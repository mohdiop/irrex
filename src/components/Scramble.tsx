"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion, useInView } from "@/hooks/useInView";

const GLYPHS = "!<>-_\\/[]{}=+*^?#";

/* decrypts its text from random glyphs when it scrolls into view */
export default function Scramble({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.5);
  const [display, setDisplay] = useState(() => text.replace(/./g, " "));

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) {
      setDisplay(text);
      return;
    }
    let frame = 0;
    const totalFrames = 36;
    let raf = 0;
    const step = () => {
      frame++;
      if (frame % 2 === 0) {
        const resolved = Math.floor((frame / totalFrames) * text.length);
        let out = text.slice(0, resolved);
        for (let i = resolved; i < text.length; i++) {
          out +=
            text[i] === " "
              ? " "
              : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        setDisplay(out);
      }
      if (frame < totalFrames) {
        raf = requestAnimationFrame(step);
      } else {
        setDisplay(text);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, text]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
