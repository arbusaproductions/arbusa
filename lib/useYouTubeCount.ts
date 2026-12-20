"use client";
import { useEffect, useState } from "react";

export default function useYouTubeCount() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/followers", { cache: "default" })
      .then((r) => { if (!r.ok) throw new Error("Unavailable"); return r.json(); })
      .then((d) => setCount(typeof d?.youtube === "number" && Number.isSafeInteger(d.youtube) && d.youtube >= 0 ? d.youtube : null))
      .catch(() => setCount(null));
  }, []);

  return count;
}
