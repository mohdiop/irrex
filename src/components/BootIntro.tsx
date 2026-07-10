"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/hooks/useInView";

const LINES = [
  "$ irrex --init",
  "> loading modules .......... ok",
  "> resolving dependencies ... ok",
  "> building interface ....... ok",
  "$ run irrex.dev",
];

/* the pixel-dissolve grid that breaks the overlay apart */
const COLS = 14;
const ROWS = 9;
const DISSOLVE_SPREAD = 700; // max per-tile delay (ms)
const DISSOLVE_TILE = 650; // longest tile animation (ms)

type Tile = { delay: number; flash: boolean; axis: "x" | "y" };

/* each square flips over on itself (like the spider-band tiles); ~15% show an irrex back */
const makeTiles = (): Tile[] =>
  Array.from({ length: COLS * ROWS }, () => ({
    delay: Math.random() * DISSOLVE_SPREAD,
    flash: Math.random() < 0.15,
    axis: Math.random() < 0.5 ? "x" : "y",
  }));

/* replays on every hard load, but not when navigating back home client-side */
let bootedThisLoad = false;

export default function BootIntro() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [filled, setFilled] = useState(false);
  const [tiles, setTiles] = useState<Tile[] | null>(null);
  // client-side back-navigation resolves to "done" before first paint (no flash)
  const [phase, setPhase] = useState<"boot" | "done">(() =>
    bootedThisLoad ? "done" : "boot",
  );

  useEffect(() => {
    if (bootedThisLoad || prefersReducedMotion()) {
      bootedThisLoad = true;
      setPhase("done");
      return;
    }
    bootedThisLoad = true;
    const timers: Array<ReturnType<typeof setTimeout>> = [];
    LINES.forEach((_, i) => {
      timers.push(setTimeout(() => setVisibleLines(i + 1), 250 + i * 240));
    });
    timers.push(setTimeout(() => setFilled(true), 1400));
    timers.push(setTimeout(() => setTiles(makeTiles()), 2250));
    timers.push(
      setTimeout(
        () => setPhase("done"),
        2250 + DISSOLVE_SPREAD + DISSOLVE_TILE + 100,
      ),
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  if (phase === "done") return null;

  const dissolving = tiles !== null;

  return (
    <div
      onClick={() => {
        if (dissolving) return;
        setTiles(makeTiles());
        setTimeout(
          () => setPhase("done"),
          DISSOLVE_SPREAD + DISSOLVE_TILE + 100,
        );
      }}
      aria-hidden
      className={`fixed inset-0 z-[100] ${
        dissolving ? "pointer-events-none" : "cursor-pointer"
      }`}
    >
      {dissolving ? (
        <div
          className="absolute inset-0 grid [perspective:1200px]"
          style={{
            gridTemplateColumns: `repeat(${COLS}, 1fr)`,
            gridTemplateRows: `repeat(${ROWS}, 1fr)`,
          }}
        >
          {tiles.map((tile, i) => (
            <span
              key={i}
              className={`boot-tile boot-tile-${tile.axis}${
                tile.flash ? "-flash" : ""
              }`}
              style={{ animationDelay: `${tile.delay}ms` }}
            />
          ))}
        </div>
      ) : (
        <div className="absolute inset-0 bg-ink" />
      )}

      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
          dissolving ? "opacity-0" : ""
        }`}
      >
        <div className="w-[420px] max-w-[85vw] text-[14px] leading-8">
          {LINES.slice(0, visibleLines).map((line, i) => (
            <p
              key={i}
              className={line.startsWith("$") ? "text-irrex" : "text-steel"}
            >
              {line}
            </p>
          ))}
          <div className="mt-4 h-[6px] w-full border border-deco p-px">
            <div
              className="h-full bg-irrex transition-[width] duration-700 ease-out"
              style={{ width: filled ? "100%" : "0%" }}
            />
          </div>
          <p className="mt-3 flex items-center gap-2 text-steel">
            {filled ? "ready." : "booting…"}
            <span className="inline-block h-[16px] w-[9px] animate-blink bg-irrex" />
          </p>
        </div>
      </div>
    </div>
  );
}
