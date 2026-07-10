"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion, useInView } from "@/hooks/useInView";

/* types its text out when it scrolls into view, terminal cursor included */
export default function TypeTitle({ text }: { text: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.6);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) {
      setCount(text.length);
      return;
    }
    if (count >= text.length) return;
    const timer = setTimeout(() => setCount(count + 1), 55);
    return () => clearTimeout(timer);
  }, [inView, count, text]);

  return (
    <span ref={ref} className="relative inline-block whitespace-nowrap">
      {/* invisible copy reserves the final width, no layout shift */}
      <span className="invisible">{text}</span>
      <span className="absolute inset-0">
        {text.slice(0, count)}
        <span
          className={`ml-[2px] inline-block h-[0.85em] w-[0.45em] translate-y-[0.08em] bg-irrex ${
            count >= text.length ? "animate-blink" : ""
          }`}
        />
      </span>
    </span>
  );
}
