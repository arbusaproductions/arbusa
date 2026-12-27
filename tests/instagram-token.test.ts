import assert from "node:assert/strict";
import { test } from "node:test";
import { getInstagramAccessToken, refreshInstagramToken } from "../lib/instagram-token.mjs";

const DAY = 86400000;
function fixture() {
  const values = new Map<string, string>();
  const env = {
    INSTAGRAM_ACCOUNT_ID: "12345",
    INSTAGRAM_ACCESS_TOKEN: "bootstrap-test-token",
    TIKTOK_TOKENS: {
      async get(key: string) { return values.get(key) ?? null; },
      async put(key: string, value: string) { values.set(key, value); },
    },
  };
  return { env, values };
}
const forbidden: typeof fetch = async () => { throw new Error("Unexpected provider request"); };

test("new tokens wait at least 24h and normal counter reads never refresh", async () => {
  const { env } = fixture();
  assert.equal(await getInstagramAccessToken(env), "bootstrap-test-token");
  assert.deepEqual(await refreshInstagramToken(env, { now: 0, request: forbidden }), { status: "initialized" });
  assert.deepEqual(await refreshInstagramToken(env, { now: DAY, request: forbidden }), { status: "not_due" });
});

test("scheduled refresh persists the returned token, uses it next time and respects expiry", async () => {
  const { env, values } = fixture();
  await refreshInstagramToken(env, { now: 0 });
  let calls = 0;
  const request: typeof fetch = async (input, options) => {
    calls++;
    const url = new URL(String(input));
    assert.equal(url.origin, "https://graph.instagram.com");
    assert.equal(url.pathname, "/refresh_access_token");
    assert.equal(url.searchParams.get("grant_type"), "ig_refresh_token");
    assert.equal(url.searchParams.get("access_token"), calls === 1 ? "bootstrap-test-token" : "renewed-1");
    // The Workers runtime throws on redirect: "error"; Node does not.
    assert.equal(options?.redirect, "manual");
    return Response.json({ access_token: `renewed-${calls}`, expires_in: 60 * DAY / 1000 });
  };
  assert.deepEqual(await refreshInstagramToken(env, { now: 2 * DAY, request }), { status: "refreshed" });
  assert.equal(await getInstagramAccessToken(env), "renewed-1");
  const state = JSON.parse([...values.values()][0]);
  assert.equal(state.expiresAt, 62 * DAY);
  await refreshInstagramToken(env, { now: 8 * DAY, request: forbidden });
  await refreshInstagramToken(env, { now: 9 * DAY, request });
  assert.equal(await getInstagramAccessToken(env), "renewed-2");
  assert.equal(calls, 2);
});

test("provider errors and malformed responses keep the token and retry next day without leaking secrets", async () => {
  for (const request of [
    async () => { throw new Error("https://example.test/?access_token=secret"); },
    async () => Response.json({ error: { message: "secret" } }, { status: 400 }),
    async () => new Response(null, { status: 302, headers: { Location: "https://example.test/" } }),
    async () => Response.json({ access_token: "bad", expires_in: "5184000" }),
    async () => Response.json({ access_token: "bad", expires_in: -1 }),
    async () => Response.json({ expires_in: 5184000 }),
  ]) {
    const { env, values } = fixture();
    await refreshInstagramToken(env, { now: 0 });
    const before = [...values.values()][0];
    await assert.rejects(refreshInstagramToken(env, { now: 2 * DAY, request }), {
      message: "Instagram token refresh failed; check connection and token storage",
    });
    assert.equal([...values.values()][0], before);
    assert.equal(await getInstagramAccessToken(env), "bootstrap-test-token");
    assert.deepEqual(await refreshInstagramToken(env, {
      now: 3 * DAY, request: async () => Response.json({ access_token: "recovered", expires_in: 5184000 }),
    }), { status: "refreshed" });
  }
});

test("manual credential replacement starts a new chain without touching TikTok", async () => {
  const { env, values } = fixture();
  values.set("access_token", "tiktok-test-token");
  await refreshInstagramToken(env, { now: 0 });
  env.INSTAGRAM_ACCESS_TOKEN = "replacement-token";
  assert.equal(await getInstagramAccessToken(env), "replacement-token");
  assert.deepEqual(await refreshInstagramToken(env, { now: DAY, request: forbidden }), { status: "initialized" });
  assert.equal(values.get("access_token"), "tiktok-test-token");
  assert.equal(values.size, 3);
});

test("storage write failures fail the scheduled invocation without exposing returned credentials", async () => {
  const { env } = fixture();
  await refreshInstagramToken(env, { now: 0 });
  env.TIKTOK_TOKENS.put = async () => { throw new Error("storage failure containing token"); };
  await assert.rejects(refreshInstagramToken(env, {
    now: 2 * DAY, request: async () => Response.json({ access_token: "renewed", expires_in: 5184000 }),
  }), { message: "Instagram token refresh failed; check connection and token storage" });
});
