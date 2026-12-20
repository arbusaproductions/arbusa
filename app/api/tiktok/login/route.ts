import { randomBytes, createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { redis, runtimeEnv } from "@/lib/server/runtime";
import { apiError, equalSecret, rateLimit } from "@/lib/server/security";
export async function GET(request: Request) {
  try {
    await rateLimit(request, "oauth-admin", 20, 600);
    const env = runtimeEnv();
    if (!env.TIKTOK_ADMIN_PASSWORD || env.TIKTOK_ADMIN_PASSWORD.length < 32 || !env.TIKTOK_CLIENT_KEY) throw new Error("Unavailable");
    const credentials = Buffer.from(`arbusa:${env.TIKTOK_ADMIN_PASSWORD}`).toString("base64");
    if (!equalSecret(request.headers.get("authorization") || "", `Basic ${credentials}`)) return NextResponse.json({ error: "Unauthorized" }, {
      status: 401, headers: { "WWW-Authenticate": 'Basic realm="Arbusa administration", charset="UTF-8"', "Cache-Control": "no-store" },
    });
    const state = randomBytes(32).toString("hex");
    await redis().set(`security:oauth:${createHash("sha256").update(state).digest("hex")}`, 1, { ex: 600 });
    const url = new URL("https://www.tiktok.com/v2/auth/authorize/");
    url.searchParams.set("client_key", env.TIKTOK_CLIENT_KEY);
    url.searchParams.set("scope", "user.info.basic,user.info.stats");
    url.searchParams.set("response_type", "code");
    url.searchParams.set("redirect_uri", "https://arbusaproductions.com/api/tiktok/callback");
    url.searchParams.set("state", state);
    const response = NextResponse.redirect(url);
    response.headers.set("Cache-Control", "no-store");
    response.cookies.set("__Host-arbusa_oauth", state, { secure: true, httpOnly: true, sameSite: "lax", path: "/", maxAge: 600 });
    return response;
  } catch (error) { return apiError(error); }
}
