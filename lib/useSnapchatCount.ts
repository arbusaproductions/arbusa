"use client";
import { useEffect, useState } from "react";

export default function useSnapchatCount() {
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("/api/snapchat", { cache: "default", signal: controller.signal });
        if (!response.ok) return;
        const data = await response.json();
        if (!controller.signal.aborted) {
          setCount(Number.isSafeInteger(data.followers) && data.followers > 0 ? data.followers : null);
        }
      } catch { /* Keep the profile link usable if Snapchat is unavailable. */ }
    }
    void load();
    const interval = window.setInterval(load, 600_000);
    return () => { controller.abort(); window.clearInterval(interval); };
  }, []);
  return count;
}
