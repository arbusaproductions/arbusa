import { createHash } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { redis, tikTokEnv } from "@/lib/server/runtime";
import { apiError, equalSecret, HttpError } from "@/lib/server/security";
export async function GET(request: Request) {
  let response: NextResponse;
  try {
    const url = new URL(request.url), state = url.searchParams.get("state") || "";
    const cookie = (await cookies()).get("__Host-arbusa_oauth")?.value || "";
    if (!/^[a-f0-9]{64}$/.test(state) || !cookie || !equalSecret(state, cookie)) throw new HttpError(400, "Ungültige oder abgelaufene Autorisierung.");
    const stored = await redis().getdel(`security:oauth:${createHash("sha256").update(state).digest("hex")}`);
    if (!stored) throw new HttpError(400, "Ungültige oder abgelaufene Autorisierung.");
    const code = url.searchParams.get("code");
    if (url.searchParams.has("error") || !code || code.length > 2048) throw new HttpError(400, "TikTok-Autorisierung wurde nicht abgeschlossen.");
    const env = tikTokEnv();
    const body = new URLSearchParams({ client_key: env.TIKTOK_CLIENT_KEY, client_secret: env.TIKTOK_CLIENT_SECRET, code, grant_type: "authorization_code", redirect_uri: "https://arbusaproductions.com/api/tiktok/callback" });
    const result = await fetch("https://open.tiktokapis.com/v2/oauth/token/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body, cache: "no-store", signal: AbortSignal.timeout(8000) });
    const data = await result.json();
    if (!result.ok || typeof data.access_token !== "string" || !data.access_token || typeof data.refresh_token !== "string" || !data.refresh_token) throw new Error("Unavailable");
    await Promise.all([env.TIKTOK_TOKENS.put("access_token", data.access_token), env.TIKTOK_TOKENS.put("refresh_token", data.refresh_token)]);
    await redis().del("social:v1:tiktok");
    response = NextResponse.json({ success: true, message: "TikTok wurde erfolgreich autorisiert." }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) { response = apiError(error); }
  response.cookies.set("__Host-arbusa_oauth", "", { secure: true, httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 });
  return response;
}
