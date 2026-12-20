"use client";
import { useEffect, useState } from "react";

export function useCountUp(target: number, duration: number = 2000) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start: number | undefined;
    let frame: number;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function tick(timestamp: number) {
      start ??= timestamp;
      const progress = reduceMotion || duration <= 0 ? 1 : Math.min(1, (timestamp - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      setCount(progress === 1 ? target : Math.floor(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return count;
}
