import { NextResponse } from "next/server";
import { Resend } from "resend";
import { runtimeEnv, redis } from "@/lib/server/runtime";
import { apiError, checkOrigin, HttpError, rateLimit, readJson, validateContact } from "@/lib/server/security";

export async function POST(request: Request) {
  try {
    checkOrigin(request);
    const { name, email, message, website } = validateContact(await readJson(request));
    if (website) return NextResponse.json({ success: true }, { headers: { "Cache-Control": "no-store" } });
    await rateLimit(request, "contact", 5, 600);
    const globalCount = await redis().eval<[], number>("local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],3600) end; return n", ["security:contact:global"], []);
    if (globalCount > 100) throw new HttpError(429, "Bitte später erneut versuchen oder direkt per E-Mail schreiben.");
    const env = runtimeEnv();
    if (!env.RESEND_API_KEY) throw new Error("Mail unavailable");
    const { data, error } = await new Resend(env.RESEND_API_KEY).emails.send({
      from: env.CONTACT_FROM_EMAIL || "Arbusa Kontaktformular <kontaktformular@arbusaproductions.com>",
      to: "business@arbusaproductions.com", replyTo: email,
      subject: `Neue Kontaktanfrage${name ? ` von ${name}` : ""}`,
      text: `Neue Nachricht über arbusaproductions.com\n\nName: ${name || "Nicht angegeben"}\nE-Mail: ${email}\n\nNachricht:\n${message}`,
    });
    if (error || !data?.id) throw new Error("Mail unavailable");
    return NextResponse.json({ success: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) { return apiError(error); }
}
