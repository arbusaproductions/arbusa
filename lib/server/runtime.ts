import { getCloudflareContext } from "@opennextjs/cloudflare";
import { Redis } from "@upstash/redis";
import type { TikTokEnv } from "../tiktokTokens";

export function runtimeEnv(): Record<string, string | undefined> {
  try { return { ...process.env, ...getCloudflareContext().env } as Record<string, string | undefined>; }
  catch { return process.env; }
}
export function redis() {
  const env = runtimeEnv();
  if (!env.UPSTASH_REDIS_REST_URL || !env.UPSTASH_REDIS_REST_TOKEN) throw new Error("Storage unavailable");
  return new Redis({ url: env.UPSTASH_REDIS_REST_URL, token: env.UPSTASH_REDIS_REST_TOKEN });
}
export function tikTokEnv(): TikTokEnv {
  const result = getCloudflareContext().env as unknown as TikTokEnv;
  if (!result.TIKTOK_TOKENS || !result.TIKTOK_CLIENT_KEY || !result.TIKTOK_CLIENT_SECRET) throw new Error("TikTok unavailable");
  return result;
}
