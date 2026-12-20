import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "dotenv";
import { randomBytes } from "node:crypto";
import { Redis } from "@upstash/redis";
const mode = process.argv[2];
const authPath = join(process.env.APPDATA, 'xdg.config', '.wrangler', 'config', 'default.toml');
const auth = readFileSync(authPath, 'utf8').match(/^oauth_token\s*=\s*"([^"]+)"/m)?.[1];
if (!auth) throw new Error('Existing Cloudflare login not available');
const account = 'b13a549fd5401714fde3e8baaf05e345';
async function api(path, method='GET', body) {
 const response = await fetch('https://api.cloudflare.com/client/v4'+path, {method, headers:{Authorization:`Bearer ${auth}`,'Content-Type':'application/json'}, body:body===undefined?undefined:JSON.stringify(body), signal:AbortSignal.timeout(15000)});
 const data = await response.json();
 if(!data.success) throw new Error(`Cloudflare ${method} ${path}: HTTP ${response.status}; codes ${data.errors?.map(e=>e.code).join(',')}`);
 return data.result;
}
if(mode==='inspect' || mode==='secure') {
 const zones = await api('/zones?name=arbusaproductions.com');
 if(zones.length!==1) throw new Error('Expected exactly one production zone');
 const zone=zones[0].id;
 for(const [setting,value] of [['always_use_https','on'],['min_tls_version','1.2'],['nel',{enabled:false}]]) {
  try {
   const result=await api(`/zones/${zone}/settings/${setting}`,mode==='secure'?'PATCH':'GET',mode==='secure'?{value}:undefined);
   console.log(setting,JSON.stringify(result.value));
  } catch(e) {console.log(e.message);}
 }
 const domains = await api(`/accounts/${account}/workers/domains`);
 console.log('Production worker domains:',JSON.stringify(domains.filter(d=>d.service==='arbusa-productions').map(d=>({hostname:d.hostname,zone_id:d.zone_id}))));
 try {
  const dns=await api(`/zones/${zone}/dns_records?name=www.arbusaproductions.com`);
  console.log('www DNS:', JSON.stringify(dns.map(d=>({type:d.type,name:d.name,content:d.content,proxied:d.proxied}))));
 } catch(e) { console.log(e.message); }
}
if(mode==='attach-www') {
 const domains=await api(`/accounts/${account}/workers/domains`);
 const main=domains.find(d=>d.hostname==='arbusaproductions.com' && d.service==='arbusa-productions');
 if(!main) throw new Error('Expected production domain missing');
 const result=await api(`/accounts/${account}/workers/domains`,'PUT',{hostname:'www.arbusaproductions.com',service:'arbusa-productions',enabled:true,zone_id:main.zone_id,zone_name:'arbusaproductions.com'});
 console.log('www attached to the existing Worker:',result.hostname);
}
if(mode==='secrets') {
 const env=parse(readFileSync('.env.local'));
 for(const name of ['RATE_LIMIT_SALT','TIKTOK_ADMIN_PASSWORD']) {
  if(!env[name]) {env[name]=randomBytes(32).toString('hex');writeFileSync('.env.local',readFileSync('.env.local','utf8')+`\n${name}=${env[name]}\n`);}
 }
 for(const name of ['UPSTASH_REDIS_REST_URL','UPSTASH_REDIS_REST_TOKEN','YT_API_KEY','YT_CHANNEL_ID','FOLLOWER_UPDATE_TOKEN','RATE_LIMIT_SALT','TIKTOK_ADMIN_PASSWORD']) {
  if(!env[name]) throw new Error(`Required local configuration missing: ${name}`);
  await api(`/accounts/${account}/workers/scripts/arbusa-productions/secrets`,'PUT',{name,text:env[name],type:'secret_text'});
  console.log(`Configured Worker secret: ${name}`);
 }
}
if(mode==='purge-visitors') {
 const env=parse(readFileSync('.env.local'));
 const store=new Redis({url:env.UPSTASH_REDIS_REST_URL,token:env.UPSTASH_REDIS_REST_TOKEN});
 let cursor='0',removed=0;
 do {
  const [next,keys]=await store.scan(cursor,{match:'visitor_seen:*',count:100});cursor=String(next);
  if(keys.some(k=>!k.startsWith('visitor_seen:'))) throw new Error('Unexpected key');
  if(keys.length) removed+=await store.del(...keys);
 } while(cursor!=='0');
 removed+=await store.del('visitor_count_total');
 console.log(`Removed ${removed} visitor-counter keys; no other keys changed.`);
}
