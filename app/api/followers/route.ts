import { NextResponse } from "next/server";
import { redis, runtimeEnv } from "@/lib/server/runtime";
import { cachedCounter, count } from "@/lib/server/counter-cache";
import { apiError, equalSecret, HttpError, rateLimit, readJson } from "@/lib/server/security";
export async function GET() {
  try {
    const result = await cachedCounter("youtube", async () => {
      const env = runtimeEnv();
      if (!env.YT_API_KEY || !env.YT_CHANNEL_ID) return { youtube: count(await redis().get("followers:youtube")) };
      const url = new URL("https://www.googleapis.com/youtube/v3/channels");
      url.searchParams.set("part", "statistics"); url.searchParams.set("id", env.YT_CHANNEL_ID); url.searchParams.set("key", env.YT_API_KEY);
      const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(8000) });
      if (!response.ok) throw new Error("Unavailable");
      const data = await response.json(), value = data?.items?.[0]?.statistics?.subscriberCount;
      if (typeof value !== "string" || !/^\d+$/.test(value)) throw new Error("Unavailable");
      return { youtube: count(Number(value)) };
    });
    return NextResponse.json(result ?? { youtube: null }, { headers: { "Cache-Control": "public, max-age=60, s-maxage=60" } });
  } catch (error) { return apiError(error); }
}
export async function POST(request: Request) {
  try {
    await rateLimit(request, "counter-admin", 20, 600);
    const secret = runtimeEnv().FOLLOWER_UPDATE_TOKEN;
    if (!secret || !equalSecret(request.headers.get("authorization") || "", `Bearer ${secret}`)) throw new HttpError(401, "Unauthorized");
    const body = await readJson(request, 1024);
    if (typeof body.platform !== "string" || !["tiktok", "instagram", "youtube"].includes(body.platform)) throw new HttpError(400, "Ungültige Plattform.");
    if (typeof body.value !== "number" || !Number.isSafeInteger(body.value) || body.value < 0) throw new HttpError(400, "Ungültiger Zählerstand.");
    await redis().set(`followers:${body.platform}`, body.value);
    await redis().del(`social:v1:${body.platform}`);
    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) { return apiError(error); }
}
