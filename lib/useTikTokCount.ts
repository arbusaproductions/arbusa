"use client";

import { useEffect, useState } from "react";

export default function useTikTokCount() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await fetch("/api/tiktok", {
          cache: "default",
        });

        if (!response.ok) {
          throw new Error("TikTok API request failed");
        }

        const data = await response.json();

        if (!cancelled && typeof data.followers === "number") {
          setCount(data.followers);
        }
      } catch (error) {
        console.error("TikTok follower count error:", error);
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  return count;
}
