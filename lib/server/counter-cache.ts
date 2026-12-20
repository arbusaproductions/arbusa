import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { redis } from "./runtime";
import { apiError } from "./security";

type Snapshot<T> = { data: T | null; freshUntil: number; storedAt: number };
export async function cachedCounter<T>(platform: string, load: () => Promise<T>): Promise<T | null> {
  const store = redis(), key = `social:v1:${platform}`;
  const stored = await store.get<Snapshot<T>>(key);
  const previous = stored && stored.storedAt > Date.now() - 86400000 ? stored : null;
  if (previous && previous.freshUntil > Date.now()) return previous.data;
  const lock = `${key}:lock`, owner = randomUUID();
  if (!(await store.set(lock, owner, { nx: true, ex: 30 }))) return previous?.data ?? null;
  try {
    try {
      const data = await load();
      await store.set(key, { data, storedAt: Date.now(), freshUntil: Date.now() + 600000 }, { ex: 86400 });
      return data;
    } catch {
      const data = previous?.data ?? null;
      await store.set(key, { data, storedAt: previous?.storedAt ?? Date.now(), freshUntil: Date.now() + 60000 }, { ex: previous?.data ? Math.max(1, Math.min(3600, Math.ceil((previous.storedAt + 86400000 - Date.now()) / 1000))) : 60 });
      return data;
    }
  } finally {
    await store.eval("if redis.call('GET',KEYS[1])==ARGV[1] then return redis.call('DEL',KEYS[1]) end; return 0", [lock], [owner]);
  }
}
export async function counterResponse(platform: string, load: () => Promise<{ followers: number | null }>) {
  try {
    const data = await cachedCounter(platform, load);
    return NextResponse.json(data ?? { followers: null }, { headers: { "Cache-Control": "public, max-age=60, s-maxage=60" } });
  } catch (error) { return apiError(error); }
}
export function count(value: unknown): number {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0) throw new Error("Invalid count");
  return value;
}
