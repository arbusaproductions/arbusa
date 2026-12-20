type KVStore = {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
};

export type TikTokTokenData = {
  access_token: string;
  refresh_token: string;
  expires_in?: number;
  refresh_expires_in?: number;
};

export type TikTokEnv = {
  TIKTOK_TOKENS: KVStore;
  TIKTOK_CLIENT_KEY: string;
  TIKTOK_CLIENT_SECRET: string;
};

export async function getTikTokAccessToken(env: TikTokEnv) {
  const token = await env.TIKTOK_TOKENS.get("access_token");

  if (!token) {
    throw new Error("Kein TikTok Access Token in KV gefunden.");
  }

  return token;
}

export async function refreshTikTokToken(env: TikTokEnv) {
  const refreshToken = await env.TIKTOK_TOKENS.get("refresh_token");

  if (!refreshToken) {
    throw new Error("Kein TikTok Refresh Token in KV gefunden.");
  }

  const body = new URLSearchParams();

  body.set("client_key", env.TIKTOK_CLIENT_KEY);
  body.set("client_secret", env.TIKTOK_CLIENT_SECRET);
  body.set("grant_type", "refresh_token");
  body.set("refresh_token", refreshToken);

  const response = await fetch("https://open.tiktokapis.com/v2/oauth/token/", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });

  const data = (await response.json()) as TikTokTokenData & {
    error?: string;
    error_description?: string;
  };

  if (!response.ok || !data.access_token || !data.refresh_token) {
    throw new Error("TikTok Token Refresh fehlgeschlagen.");
  }

  await Promise.all([
    env.TIKTOK_TOKENS.put("access_token", data.access_token),
    env.TIKTOK_TOKENS.put("refresh_token", data.refresh_token),
  ]);

  return data.access_token;
}
