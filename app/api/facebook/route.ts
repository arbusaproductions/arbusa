import { runtimeEnv } from "@/lib/server/runtime";
import { counterResponse, count } from "@/lib/server/counter-cache";
export async function GET() {
  return counterResponse("facebook", async () => {
    const env = runtimeEnv();
    if (!env.FACEBOOK_PAGE_ACCESS_TOKEN || !env.FACEBOOK_PAGE_ID || !/^\d+$/.test(env.FACEBOOK_PAGE_ID)) throw new Error("Unavailable");
    const response = await fetch(`https://graph.facebook.com/v26.0/${env.FACEBOOK_PAGE_ID}?fields=followers_count`, { headers: { Authorization: `Bearer ${env.FACEBOOK_PAGE_ACCESS_TOKEN}` }, cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error("Unavailable");
    const data = await response.json();
    if (data.error) throw new Error("Unavailable");
    return { followers: count(data.followers_count) };
  });
}
