import { spawnSync } from "node:child_process";
import { existsSync, writeFileSync, readFileSync, readdirSync, statSync } from "node:fs";
import { resolve, join } from "node:path";
import { parse } from "dotenv";

// OpenNext otherwise serializes every local dotenv value into a deployable module.
function sanitize() {
  const target = ".open-next/cloudflare/next-env.mjs";
  if (existsSync(target)) writeFileSync(target, "export const production = {};\nexport const development = {};\nexport const test = {};\n");
}
sanitize();
const result = spawnSync(process.execPath, ["node_modules/@opennextjs/cloudflare/dist/cli/index.js", "build"], { stdio: "inherit" });
sanitize();
if (result.status !== 0) process.exit(result.status ?? 1);
const secrets = Object.entries(existsSync(".env.local") ? parse(readFileSync(".env.local")) : {}).filter(([key, value]) => /TOKEN|SECRET|PASSWORD|API_KEY/.test(key) && value.length >= 8);
function check(folder) {
  for (const name of readdirSync(folder)) {
    const path = join(folder, name);
    if (statSync(path).isDirectory()) check(path);
    else if (/\.(m?js|json|html|txt|map)$/.test(name)) {
      const contents = readFileSync(path, "utf8");
      for (const [key, value] of secrets) if (contents.includes(value)) throw new Error(`Build contains a secret: ${key} in ${resolve(path)}`);
    }
  }
}
check(".open-next");
console.log("Cloudflare build checked: no local secret values in deployable files.");
