export const SNAPCHAT_USERNAME = "arbusaofficial";
export const SNAPCHAT_PROFILE_URL = `https://www.snapchat.com/@${SNAPCHAT_USERNAME}`;

export function parseSnapchatFollowers(html: string): number | null {
  const script = html.match(/<script\b[^>]*\bid=["']__NEXT_DATA__["'][^>]*>([\s\S]*?)<\/script>/i);
  if (script) {
    try {
      const data = JSON.parse(script[1]);
      const count = profileCount(data?.props?.pageProps?.userProfile?.publicProfileInfo);
      if (count !== null) return count;
    } catch { /* Continue with the current streamed profile format. */ }
  }

  // Snapchat now embeds publicProfile in Next.js Flight JSON. Decode data only;
  // never evaluate upstream JavaScript. Chunks may split a record mid-string.
  const chunks: string[] = [];
  for (const [, body] of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) {
    const push = body.match(/^\s*self\.__next_f\.push\(([\s\S]*)\)\s*;?\s*$/);
    if (!push) continue;
    try {
      const chunk = JSON.parse(push[1]);
      if (Array.isArray(chunk) && chunk[0] === 1 && typeof chunk[1] === "string") chunks.push(chunk[1]);
    } catch { /* Ignore scripts that are not plain JSON data pushes. */ }
  }
  for (const line of chunks.join("").split("\n")) {
    const record = line.match(/^[\da-f]+:([\[{].*)$/i);
    if (!record) continue;
    try {
      const pending: unknown[] = [JSON.parse(record[1])];
      while (pending.length) {
        const node = pending.pop();
        if (!node || typeof node !== "object") continue;
        if (!Array.isArray(node)) {
          const count = profileCount((node as Record<string, unknown>).publicProfile);
          if (count !== null) return count;
        }
        pending.push(...Object.values(node));
      }
    } catch { /* Other Flight record types are not profile data. */ }
  }
  return null;
}

function profileCount(profile: unknown): number | null {
  if (!profile || typeof profile !== "object") return null;
  const { username, subscriberCount: value } = profile as Record<string, unknown>;
  if (typeof username !== "string" || username.toLowerCase() !== SNAPCHAT_USERNAME) return null;
  if (typeof value !== "number" && typeof value !== "string") return null;
  if (typeof value === "string" && !/^\d+$/.test(value)) return null;
  const count = Number(value);
  return Number.isSafeInteger(count) && count > 0 ? count : null;
}
