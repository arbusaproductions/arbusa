import assert from "node:assert/strict";
import { test } from "node:test";
import { checkOrigin, equalSecret, HttpError, readJson, validateContact } from "../lib/server/security";
import { count } from "../lib/server/counter-cache";
import { securityHeaders } from "../lib/security-headers.mjs";
import { inlineScriptHashes, deferNextScripts } from "../lib/script-hashes.mjs";
import { documentRequest } from "../lib/document-request.mjs";

test("HTML reload obtains a full body for CSP hashing while assets keep conditional caching", () => {
  const headers = { Accept: "text/html", "If-None-Match": 'W/"old"', "If-Modified-Since": "Sun, 11 Oct 2026 10:00:00 GMT" };
  const original = new Request("https://arbusaproductions.com/", { headers });
  const prepared = documentRequest(original);
  assert.equal(prepared.headers.has("if-none-match"), false);
  assert.equal(prepared.headers.has("if-modified-since"), false);
  assert.equal(original.headers.has("if-none-match"), true);
  const asset = new Request("https://arbusaproductions.com/_next/a.js", { headers: { ...headers, Accept: "*/*" } });
  assert.equal(documentRequest(asset), asset);
  const rsc = new Request(original, { headers: { ...headers, RSC: "1" } });
  assert.equal(documentRequest(rsc), rsc);
});

test("Next bootstrap waits for inline Flight data without changing CSP script bodies", () => {
  const html = '<script src="/_next/static/a.js" async=""></script><script>self.__next_f.push([0])</script><script src="/other.js" async></script>';
  const prepared = deferNextScripts(html);
  assert.equal(prepared, '<script src="/_next/static/a.js" defer></script><script>self.__next_f.push([0])</script><script src="/other.js" async></script>');
  assert.deepEqual(inlineScriptHashes(prepared), inlineScriptHashes(html));
  assert.equal(deferNextScripts(prepared), prepared);
});

test("contact rejects coercion, mail header injection and missing messages", () => {
  assert.throws(() => validateContact({ name: {}, email: "a@example.com", message: "Hi" }), HttpError);
  assert.throws(() => validateContact({ name: "a\r\nBcc: x@example.com", email: "a@example.com", message: "Hi" }), HttpError);
  assert.throws(() => validateContact({ email: "a@example.com", message: " " }), HttpError);
  assert.throws(() => validateContact({ email: "a,b@example.com", message: "Hello" }), HttpError);
  assert.equal(validateContact({ email: "a@example.com", message: "Hello\nWorld" }).name, "");
});
test("JSON reader enforces content type, shape and streamed byte limit", async () => {
  const request = (body: string, type = "application/json") => new Request("https://arbusaproductions.com/api/contact", { method: "POST", headers: { "Content-Type": type }, body });
  assert.deepEqual(await readJson(request('{"name":"A"}')), { name: "A" });
  await assert.rejects(readJson(request("[]")), { status: 400 });
  await assert.rejects(readJson(request("{}", "text/plain")), { status: 415 });
  await assert.rejects(readJson(request('{"x":"12345"}'), 8), { status: 413 });
  await assert.rejects(readJson(request("{")), { status: 400 });
});
test("foreign origins rejected and secrets compared without length errors", () => {
  assert.throws(() => checkOrigin(new Request("https://arbusaproductions.com/api/contact", { headers: { Origin: "https://evil.example" } })), { status: 403 });
  assert.doesNotThrow(() => checkOrigin(new Request("https://arbusaproductions.com/api/contact", { headers: { Origin: "https://arbusaproductions.com" } })));
  assert.equal(equalSecret("abc", "abc"), true);
  assert.equal(equalSecret("a", "different"), false);
});
test("counts must be safe nonnegative integers and production CSP forbids eval", () => {
  for (const value of [NaN, Infinity, -1, 1.2, "42", Number.MAX_SAFE_INTEGER + 1]) assert.throws(() => count(value));
  assert.equal(count(0), 0);
  assert.equal(securityHeaders()["Content-Security-Policy"].includes("unsafe-eval"), false);
  assert.equal(securityHeaders()["X-Frame-Options"], "DENY");
  const strict = securityHeaders(false, ["sha256-test"])["Content-Security-Policy"];
  assert.equal(strict.split("script-src")[1].split(";")[0].includes("unsafe-inline"), false);
  assert.equal(strict.includes("'sha256-test'"), true);
  assert.deepEqual(inlineScriptHashes('<script src="/a.js"></script><script>x</script><script>x</script>'), ["sha256-LXEWQrcmsEQBYnyp+6wy9chTD7GQPMTbAiWHF5IaSIE="]);
});
