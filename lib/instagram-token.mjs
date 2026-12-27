const DAY = 86400000;

// Separate keys in the existing private token namespace; no TikTok keys change.
// A manually replaced bootstrap secret automatically starts a new token chain.
async function tokenKey(env) {
  if (!env.INSTAGRAM_ACCESS_TOKEN || !/^\d+$/.test(env.INSTAGRAM_ACCOUNT_ID ?? "")) {
    throw new Error("Instagram configuration unavailable");
  }
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(env.INSTAGRAM_ACCESS_TOKEN));
  const fingerprint = Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, "0")).join("");
  return `instagram:v1:${env.INSTAGRAM_ACCOUNT_ID}:${fingerprint}`;
}

async function readState(store, key) {
  const raw = await store.get(key);
  if (!raw) return null;
  let state;
  try { state = JSON.parse(raw); } catch { throw new Error("Instagram token storage invalid"); }
  if (typeof state.accessToken !== "string" || !state.accessToken ||
      !Number.isSafeInteger(state.nextRefreshAt) ||
      !(state.expiresAt === null || Number.isSafeInteger(state.expiresAt))) {
    throw new Error("Instagram token storage invalid");
  }
  return state;
}

export async function getInstagramAccessToken(env) {
  const key = await tokenKey(env);
  // Local Next.js development can use .env.local without a KV binding.
  if (!env.TIKTOK_TOKENS) return env.INSTAGRAM_ACCESS_TOKEN;
  const state = await readState(env.TIKTOK_TOKENS, key);
  return state?.accessToken ?? env.INSTAGRAM_ACCESS_TOKEN;
}

export async function refreshInstagramToken(env, { now = Date.now(), request = fetch } = {}) {
  // Never propagate provider errors/URLs: the refresh URL contains a credential.
  try {
    if (!env.TIKTOK_TOKENS) throw new Error("Missing storage");
    const key = await tokenKey(env);
    const state = await readState(env.TIKTOK_TOKENS, key);
    if (!state) {
      // Dashboard tokens must be at least 24h old before their first refresh.
      await env.TIKTOK_TOKENS.put(key, JSON.stringify({
        accessToken: env.INSTAGRAM_ACCESS_TOKEN,
        nextRefreshAt: now + 25 * 3600000,
        expiresAt: null,
      }));
      return { status: "initialized" };
    }
    if (state.nextRefreshAt > now) return { status: "not_due" };
    const url = new URL("https://graph.instagram.com/refresh_access_token");
    url.searchParams.set("grant_type", "ig_refresh_token");
    url.searchParams.set("access_token", state.accessToken);
    // Workers rejects redirect: "error". "manual" leaves a 3xx for the ok check below.
    const response = await request(url, { cache: "no-store", redirect: "manual", signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error("Provider rejected refresh");
    const data = await response.json();
    if (data.error || typeof data.access_token !== "string" || !data.access_token ||
        !Number.isSafeInteger(data.expires_in) || data.expires_in < 2 * DAY / 1000 || data.expires_in > 366 * DAY / 1000) {
      throw new Error("Invalid refresh response");
    }
    const lifetime = data.expires_in * 1000;
    await env.TIKTOK_TOKENS.put(key, JSON.stringify({
      accessToken: data.access_token,
      nextRefreshAt: now + Math.min(7 * DAY, lifetime / 2),
      expiresAt: now + lifetime,
    }));
    return { status: "refreshed" };
  } catch {
    // Reject the scheduled event so Cloudflare records a failed invocation.
    // Keep the previous state intact; tomorrow's cron retries automatically.
    throw new Error("Instagram token refresh failed; check connection and token storage");
  }
}
