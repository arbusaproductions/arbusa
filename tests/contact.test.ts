import assert from "node:assert/strict";
import { test } from "node:test";
import { POST } from "../app/api/contact/route";

test("contact sends plain text to business, sets one Reply-To and requires Resend acceptance", async t => {
  const values = {
    UPSTASH_REDIS_REST_URL: "https://redis.example.invalid",
    UPSTASH_REDIS_REST_TOKEN: "test",
    RATE_LIMIT_SALT: "test",
    RESEND_API_KEY: "test",
    CONTACT_FROM_EMAIL: "",
  };
  const previous = { ...process.env };
  Object.assign(process.env, values);
  t.after(() => {
    for (const key of Object.keys(values)) {
      if (previous[key] === undefined) delete process.env[key];
      else process.env[key] = previous[key];
    }
  });
  const messages: Record<string, unknown>[] = [];
  let accepted = true;
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
    const req = new Request(input, init);
    if (new URL(req.url).hostname === "redis.example.invalid") {
      return Response.json([{ result: 1 }]);
    }
    if (req.url !== "https://api.resend.com/emails") throw new Error("Unexpected request");
    messages.push(await req.json());
    return Response.json(accepted ? { id: "test-mail" } : {});
  });
  const send = (name: string) => POST(new Request("https://arbusaproductions.com/api/contact", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "sender+test@example.org", name, message: "Hello" }),
  }));
  assert.deepEqual(await (await send("Test")).json(), { success: true });
  assert.equal(messages[0].from, "Arbusa Kontaktformular <kontaktformular@arbusaproductions.com>");
  assert.equal(messages[0].to, "business@arbusaproductions.com");
  assert.equal(messages[0].reply_to, "sender+test@example.org");
  assert.equal(messages[0].subject, "Neue Kontaktanfrage von Test");
  assert.equal(messages[0].html, undefined);
  accepted = false;
  const diagnostics = t.mock.method(console, "error", () => {});
  assert.equal((await send("")).status, 503);
  assert.equal(messages[1].subject, "Neue Kontaktanfrage");
  assert.deepEqual(diagnostics.mock.calls[0].arguments, ["contact: delivery-unconfirmed"]);
});
