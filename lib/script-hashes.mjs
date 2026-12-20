import { createHash } from "node:crypto";

// Cached async chunks can start hydration before the inline Flight payload has
// arrived. Defer Next's external scripts until the document has been parsed.
export function deferNextScripts(html) {
  return html.replace(/<script\b([^>]*)>/gi, (tag, attributes) => {
    if (!/\bsrc=["']\/_next\//i.test(attributes)) return tag;
    return tag.replace(/\sasync(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?(?=\s|>)/i, " defer");
  });
}

// Hash the actual HTML after the adapter has produced its RSC transport scripts.
export function inlineScriptHashes(html) {
  const hashes = new Set();
  for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (!/\bsrc\s*=/.test(match[1]) && match[2]) hashes.add(`sha256-${createHash("sha256").update(match[2]).digest("base64")}`);
  }
  return [...hashes];
}
