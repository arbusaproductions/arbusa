import assert from "node:assert/strict";
import { test } from "node:test";
import { parseSnapchatFollowers } from "../lib/snapchat";

const profile = (subscriberCount: unknown, username = "arbusaofficial") => ({ username, subscriberCount });
const push = (text: string) => `<script nonce="test">self.__next_f.push(${JSON.stringify([1, text])})</script>`;
const record = (value: unknown) => `5:["$","$L21",null,${JSON.stringify({ publicProfile: value })}]\n`;

test("Snapchat reads current streamed publicProfile data, including split records and escaped text", () => {
  const text = record({ ...profile(7800), bio: 'DIY "builds"\nGermany', relatedAccounts: [profile(999999, "other")] });
  assert.equal(parseSnapchatFollowers(push(text)), 7800);
  assert.equal(parseSnapchatFollowers(push(text.slice(0, 60)) + push(text.slice(60))), 7800);
  assert.equal(parseSnapchatFollowers(push(record(profile("7801", "ArbusaOfficial")))), 7801);
});

test("Snapchat keeps support for the legacy profile payload", () => {
  const data = { props: { pageProps: { userProfile: { publicProfileInfo: profile(7800) } } } };
  assert.equal(parseSnapchatFollowers(`<script id="__NEXT_DATA__" type="application/json">${JSON.stringify(data)}</script>`), 7800);
});

test("Snapchat rejects unrelated accounts, missing and invalid counts, and display-only numbers", () => {
  for (const count of [0, -1, 1.5, null, true, {}, "7.8K", "", " 7800", Number.MAX_SAFE_INTEGER + 1]) {
    assert.equal(parseSnapchatFollowers(push(record(profile(count)))), null);
  }
  assert.equal(parseSnapchatFollowers(push(record(profile(9999, "other")))), null);
  assert.equal(parseSnapchatFollowers('<span data-testid="profile-subscriber-count">7.8K followers</span>'), null);
  assert.equal(parseSnapchatFollowers(push('5:{"subscriberCount":9999}\n')), null);
});

test("Snapchat skips malformed data and does not execute JavaScript", () => {
  assert.equal(parseSnapchatFollowers('<script>self.__next_f.push([1, (() => { throw Error("must not execute") })()])</script>'), null);
  assert.equal(parseSnapchatFollowers(push('1:not JSON\n') + push(record(profile(7800)))), 7800);
  assert.equal(parseSnapchatFollowers('<script id="__NEXT_DATA__">broken</script>' + push(record(profile(7800)))), 7800);
  assert.equal(parseSnapchatFollowers(push('5:{"publicProfile":')), null);
});
