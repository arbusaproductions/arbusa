import { tikTokEnv } from "@/lib/server/runtime";
import { getTikTokAccessToken, refreshTikTokToken } from "@/lib/tiktokTokens";
import { counterResponse, count } from "@/lib/server/counter-cache";
export async function GET() {
  return counterResponse("tiktok", async () => {
    const env = tikTokEnv();
    const load = (token: string) => fetch("https://open.tiktokapis.com/v2/user/info/?fields=follower_count", {
      headers: { Authorization: `Bearer ${token}` }, cache: "no-store", signal: AbortSignal.timeout(8000),
    });
    let response = await load(await getTikTokAccessToken(env));
    let data = await response.json();
    if (response.status === 401 || ["access_token_invalid", "invalid_token"].includes(data?.error?.code)) {
      response = await load(await refreshTikTokToken(env)); data = await response.json();
    }
    if (!response.ok || data?.error?.code !== "ok") throw new Error("Unavailable");
    return { followers: count(data?.data?.user?.follower_count) };
  });
}
