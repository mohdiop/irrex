"use client";

import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const html = document.documentElement;
        const max = html.scrollHeight - html.clientHeight;
        setProgress(max > 0 ? html.scrollTop / max : 0);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-[72px] z-40 h-[2px]"
    >
      <div
        className="h-full origin-left bg-irrex"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
