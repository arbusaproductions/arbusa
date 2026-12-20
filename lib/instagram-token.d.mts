export type InstagramEnv = {
  INSTAGRAM_ACCESS_TOKEN?: string;
  INSTAGRAM_ACCOUNT_ID?: string;
  TIKTOK_TOKENS?: {
    get(key: string): Promise<string | null>;
    put(key: string, value: string): Promise<void>;
  };
};
export function getInstagramAccessToken(env: InstagramEnv): Promise<string>;
export function refreshInstagramToken(env: InstagramEnv, options?: {
  now?: number;
  request?: typeof fetch;
}): Promise<{ status: "initialized" | "not_due" | "refreshed" }>;
