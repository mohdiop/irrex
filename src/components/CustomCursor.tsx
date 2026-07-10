"use client";

import { useEffect, useRef, useState } from "react";

type Mode = "default" | "link" | "text";

const LINK_TARGETS = "a, button, [role='button'], label, summary, select";
const TEXT_TARGETS = "input, textarea, [contenteditable='true']";

/* effective background luminance under an element: walk up until an opaque background */
function bgLuminance(start: Element | null): number {
  let el: Element | null = start;
  while (el) {
    const bg = getComputedStyle(el).backgroundColor;
    const m = bg.match(
      /rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)/,
    );
    if (m) {
      const alpha = m[4] === undefined ? 1 : parseFloat(m[4]);
      if (alpha >= 0.5) {
        return (0.299 * +m[1] + 0.587 * +m[2] + 0.114 * +m[3]) / 255;
      }
    }
    el = el.parentElement;
  }
  return 0.05; // page default: ink
}

/* code-target cursor: an instant irrex block + a lagging bracket frame */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  // only replace the cursor on precise pointers (mouse/trackpad, not touch)
  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add("custom-cursor-on");

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let ringX = x;
    let ringY = y;
    let down = false;
    let raf = 0;
    let frame = 0;

    const setMode = (mode: Mode) => {
      dot.dataset.mode = mode;
      ring.dataset.mode = mode;
    };

    const readTarget = (el: Element | null) => {
      if (el?.closest?.(TEXT_TARGETS)) setMode("text");
      else if (el?.closest?.(LINK_TARGETS)) setMode("link");
      else setMode("default");
      // flip to ink over light backgrounds (irrex bands, buttons…)
      const contrast = bgLuminance(el) > 0.55 ? "dark" : "light";
      if (dot.dataset.contrast !== contrast) {
        dot.dataset.contrast = contrast;
        ring.dataset.contrast = contrast;
      }
    };

    const render = () => {
      ringX += (x - ringX) * 0.22;
      ringY += (y - ringY) * 0.22;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${
        down ? 0.75 : 1
      })`;
      // re-sample what's under the pointer (~10x/s): tracks hover color
      // transitions and the page scrolling beneath a stationary cursor
      if (++frame % 6 === 0) {
        readTarget(document.elementFromPoint(x, y));
      }
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.opacity = "1";
      ring.style.opacity = "1";
      readTarget(e.target as Element | null);
    };
    const onDown = () => {
      down = true;
    };
    const onUp = () => {
      down = false;
    };
    const onLeave = () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      document.documentElement.classList.remove("custom-cursor-on");
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={ringRef} aria-hidden className="site-cursor-ring">
        <span className="site-cursor-corner site-cursor-tl" />
        <span className="site-cursor-corner site-cursor-tr" />
        <span className="site-cursor-corner site-cursor-bl" />
        <span className="site-cursor-corner site-cursor-br" />
      </div>
      <div ref={dotRef} aria-hidden className="site-cursor-dot" />
    </>
  );
}
