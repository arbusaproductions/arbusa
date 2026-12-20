import { runtimeEnv } from "@/lib/server/runtime";
import { counterResponse, count } from "@/lib/server/counter-cache";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getInstagramAccessToken, type InstagramEnv } from "@/lib/instagram-token.mjs";
export async function GET() {
  return counterResponse("instagram", async () => {
    const env = runtimeEnv();
    if (!env.INSTAGRAM_ACCESS_TOKEN || !env.INSTAGRAM_ACCOUNT_ID || !/^\d+$/.test(env.INSTAGRAM_ACCOUNT_ID)) throw new Error("Unavailable");
    let tokenEnv: InstagramEnv = env;
    try { tokenEnv = getCloudflareContext().env as unknown as InstagramEnv; } catch { /* Local Next.js */ }
    const token = await getInstagramAccessToken(tokenEnv);
    const url = new URL(`https://graph.instagram.com/${env.INSTAGRAM_ACCOUNT_ID}`);
    url.searchParams.set("fields", "followers_count");
    const response = await fetch(url, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error("Unavailable");
    const data = await response.json();
    if (data.error) throw new Error("Unavailable");
    return { followers: count(data.followers_count) };
  });
}
