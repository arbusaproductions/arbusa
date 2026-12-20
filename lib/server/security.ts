import { createHmac, createHash, timingSafeEqual } from "node:crypto";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextResponse } from "next/server";
import { redis, runtimeEnv } from "./runtime";

export class HttpError extends Error {
  constructor(public status: number, message: string) { super(message); }
}
export function equalSecret(a: string, b: string) {
  return timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());
}
export async function readJson(request: Request, limit = 32768): Promise<Record<string, unknown>> {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") throw new HttpError(415, "Bitte JSON senden.");
  if (Number(request.headers.get("content-length")) > limit) throw new HttpError(413, "Die Anfrage ist zu groß.");
  if (!request.body) throw new HttpError(400, "Ungültige Anfrage.");
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let length = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.length;
      if (length > limit) { await reader.cancel(); throw new HttpError(413, "Die Anfrage ist zu groß."); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  try {
    const value = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error();
    return value;
  } catch { throw new HttpError(400, "Ungültige Anfrage."); }
}
export function validateContact(body: Record<string, unknown>) {
  const field = (key: string, max: number, optional = false) => {
    const value = body[key];
    if (optional && value === undefined) return "";
    if (typeof value !== "string" || value.length > max) throw new HttpError(400, "Ungültige oder zu lange Eingabe.");
    return value.trim();
  };
  const name = field("name", 100, true), email = field("email", 200), message = field("message", 5000), website = field("website", 200, true);
  if (!/^[^\s@,;:<>"]+@[^\s@,;:<>"]+\.[^\s@,;:<>"]+$/.test(email) || /[\x00-\x1f\x7f]/.test(email + name) || !message || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(message)) throw new HttpError(400, "Bitte E-Mail-Adresse und Nachricht prüfen.");
  return { name, email, message, website };
}
export function checkOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (request.headers.get("sec-fetch-site") === "cross-site" || (origin && origin !== new URL(request.url).origin)) throw new HttpError(403, "Diese Anfrage ist nicht erlaubt.");
}
export async function rateLimit(request: Request, purpose: string, maximum: number, seconds: number) {
  let ip = "local";
  try { getCloudflareContext(); ip = request.headers.get("cf-connecting-ip") ?? "unknown"; }
  catch { if (process.env.NODE_ENV === "production") ip = "unknown"; }
  const salt = runtimeEnv().RATE_LIMIT_SALT;
  if (!salt) throw new Error("Rate limiter unavailable");
  const window = Math.floor(Date.now() / (seconds * 1000));
  const identifier = createHmac("sha256", salt).update(`${purpose}:${window}:${ip}`).digest("hex");
  const result = await redis().eval<[number], number>("local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end; return n", [`security:rate:${purpose}:${identifier}`], [seconds]);
  if (result > maximum) throw new HttpError(429, "Zu viele Anfragen. Bitte später erneut versuchen.");
}
export function apiError(error: unknown) {
  const expected = error instanceof HttpError;
  return NextResponse.json({ error: expected ? error.message : "Der Dienst ist vorübergehend nicht verfügbar." }, {
    status: expected ? error.status : 503,
    headers: { "Cache-Control": "no-store", ...(expected && error.status === 429 ? { "Retry-After": "600" } : {}) },
  });
}
