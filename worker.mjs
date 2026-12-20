import handler from "./.open-next/worker.js";
import { securityHeaders } from "./lib/security-headers.mjs";
import { inlineScriptHashes, deferNextScripts } from "./lib/script-hashes.mjs";
import { documentRequest } from "./lib/document-request.mjs";
import { refreshInstagramToken } from "./lib/instagram-token.mjs";
export * from "./.open-next/worker.js";

const worker = {
  async scheduled(_event, env) {
    await refreshInstagramToken(env);
  },
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const production = ["arbusaproductions.com", "www.arbusaproductions.com"].includes(url.hostname);
    if (production && (url.protocol !== "https:" || url.hostname !== "arbusaproductions.com")) {
      url.protocol = "https:"; url.hostname = "arbusaproductions.com"; url.port = "";
      return new Response(null, { status: 308, headers: { Location: url.toString(), ...securityHeaders() } });
    }
    const result = await handler.fetch(documentRequest(request), env, ctx);
    let body = result.body;
    let scriptHashes = [];
    const isHtml = result.headers.get("content-type")?.includes("text/html");
    if (result.body && isHtml) {
      const html = deferNextScripts(await result.text());
      scriptHashes = inlineScriptHashes(html);
      body = html;
    }
    const response = new Response(body, result);
    response.headers.delete("content-length");
    // Revalidate the document so a deployment cannot leave browsers using an old
    // React payload. Versioned JS/CSS assets keep their existing cache policy.
    if (isHtml) {
      response.headers.set("Cache-Control", "no-store");
      response.headers.delete("etag");
    }
    for (const [key, value] of Object.entries(securityHeaders(!production && url.protocol === "http:", scriptHashes))) response.headers.set(key, value);
    for (const key of ["x-powered-by", "nel", "report-to"]) response.headers.delete(key);
    return response;
  },
};

export default worker;
