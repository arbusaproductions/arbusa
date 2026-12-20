import { parseSnapchatFollowers, SNAPCHAT_PROFILE_URL } from "@/lib/snapchat";
import { counterResponse } from "@/lib/server/counter-cache";
export async function GET() {
  return counterResponse("snapchat", async () => {
    const response = await fetch(SNAPCHAT_PROFILE_URL, { cache: "no-store", signal: AbortSignal.timeout(8000), headers: { Accept: "text/html" } });
    if (!response.ok) throw new Error("Unavailable");
    const followers = parseSnapchatFollowers(await response.text());
    if (followers === null) throw new Error("Unavailable");
    return { followers };
  });
}
