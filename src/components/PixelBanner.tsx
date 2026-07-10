"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Reveal from "./Reveal";
import { useContactCta } from "@/hooks/useContactCta";

/* deterministic pseudo-random generator so server and client render the same scatter */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Tile = {
  x: number;
  y: number;
  delay: number;
  side: "left" | "right";
  axis: "x" | "y";
};

function makeScatter(seed: number, count: number, side: "left" | "right") {
  const rand = mulberry32(seed);
  const tiles: Tile[] = [];
  for (let i = 0; i < count; i++) {
    // denser at the outer edge (x close to 0), dissolving inward
    const x = Math.floor((rand() * rand() * 200) / 20) * 20;
    const y = Math.floor((rand() * 230) / 10) * 10;
    // the band gets "gnawed" from the outside in: outer tiles land first
    const delay = x * 6 + rand() * 450;
    tiles.push({ x, y, delay, side, axis: rand() > 0.5 ? "x" : "y" });
  }
  return tiles;
}

const TILES: Tile[] = [
  ...makeScatter(7, 38, "left"),
  ...makeScatter(13, 38, "right"),
];

/* the spider pixel-art, rebuilt inline so the pupils can move and blink */
function SpiderArt({
  pupil,
  blink,
}: {
  pupil: { dx: number; dy: number };
  blink: boolean;
}) {
  return (
    <svg
      viewBox="0 0 300 195"
      preserveAspectRatio="none"
      className="h-full w-full"
      aria-hidden
    >
      <path d="M52 0H212V30H52V0Z" fill="#0D0D0F" />
      <path d="M29 30H249V135H29V30Z" fill="#0D0D0F" />
      <path d="M270 165H300V195H270V165Z" fill="#0D0D0F" />
      <path
        d="M300 165H260V195H230V165H220V195H190V165H110V195H80V165H70V195H40V165H30V195H0V135H300V165Z"
        fill="#0D0D0F"
      />
      {blink ? (
        <>
          <rect x={55} y={78} width={55} height={10} fill="#F4F6F8" />
          <rect x={127} y={78} width={55} height={10} fill="#F4F6F8" />
        </>
      ) : (
        <>
          <rect x={55} y={33} width={55} height={100} fill="#F4F6F8" />
          <rect x={127} y={33} width={55} height={100} fill="#F4F6F8" />
          <rect
            x={70 + pupil.dx}
            y={43 + pupil.dy}
            width={25}
            height={80}
            fill="#0D0D0F"
          />
          <rect
            x={142 + pupil.dx}
            y={43 + pupil.dy}
            width={25}
            height={80}
            fill="#0D0D0F"
          />
        </>
      )}
    </svg>
  );
}

function Spider() {
  const t = useTranslations("whoWeAre");
  const { open } = useContactCta();
  const ref = useRef<HTMLDivElement>(null);
  const [pupil, setPupil] = useState({ dx: 0, dy: 0 });
  const [blink, setBlink] = useState(false);
  const [hovered, setHovered] = useState(false);

  // the eyes follow the cursor, snapped to a pixel grid
  useEffect(() => {
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height * 0.4; // eye level
        const distX = e.clientX - cx;
        const distY = e.clientY - cy;
        const dist = Math.hypot(distX, distY);
        if (dist < 1) return;
        const amp = Math.min(1, dist / 250);
        setPupil({
          dx: Math.round(((distX / dist) * 12 * amp) / 4) * 4,
          dy: Math.round(((distY / dist) * 6 * amp) / 3) * 3,
        });
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // random blinking
  useEffect(() => {
    let alive = true;
    let timer: ReturnType<typeof setTimeout>;
    const loop = () => {
      timer = setTimeout(
        () => {
          setBlink(true);
          timer = setTimeout(() => {
            setBlink(false);
            if (alive) loop();
          }, 160);
        },
        2500 + Math.random() * 3500,
      );
    };
    loop();
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, []);

  return (
    <div
      ref={ref}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className="absolute bottom-[22px] left-1/2 z-10 h-[106px] w-[163px] -translate-x-1/2 cursor-pointer lg:bottom-[27px] lg:h-[195px] lg:w-[300px]"
    >
      <SpiderArt pupil={pupil} blink={blink} />

      {/* "text us" bubble */}
      <button
        type="button"
        onClick={open}
        tabIndex={hovered ? 0 : -1}
        aria-hidden={!hovered}
        className={`absolute -top-[44px] left-1/2 h-9 -translate-x-1/2 cursor-pointer bg-ink px-4 text-[13px] font-bold whitespace-nowrap text-irrex transition-all duration-300 ${
          hovered
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-3 scale-50 opacity-0"
        }`}
      >
        {t("textUs")}
        <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rotate-45 bg-ink" />
      </button>
    </div>
  );
}

/* a square that flips over on itself: black on the front, irrex on the back */
function FlipTile({ tile, flipped }: { tile: Tile; flipped: boolean }) {
  const rotate =
    tile.axis === "x" ? "[transform:rotateX(180deg)]" : "[transform:rotateY(180deg)]";

  return (
    <div
      className="absolute size-[12px] [perspective:150px] lg:size-[20px]"
      style={{
        [tile.side]: tile.x,
        top: tile.y,
      }}
    >
      <div
        className={`relative h-full w-full transition-transform duration-600 [transform-style:preserve-3d] ${
          flipped ? rotate : ""
        }`}
      >
        <div className="absolute inset-0 bg-ink [backface-visibility:hidden]" />
        <div
          className={`absolute inset-0 bg-irrex [backface-visibility:hidden] ${rotate}`}
        />
      </div>
    </div>
  );
}

export default function PixelBanner() {
  const t = useTranslations("whoWeAre");
  const bandRef = useRef<HTMLDivElement>(null);
  // tiles start on their irrex face (invisible on the band)
  const [flipped, setFlipped] = useState<boolean[]>(() =>
    TILES.map(() => true),
  );

  const setTile = (i: number, value: boolean) =>
    setFlipped((prev) => {
      if (prev[i] === value) return prev;
      const next = [...prev];
      next[i] = value;
      return next;
    });

  useEffect(() => {
    const el = bandRef.current;
    if (!el) return;

    let alive = true;
    const timeouts: Array<ReturnType<typeof setTimeout>> = [];
    let flicker: ReturnType<typeof setInterval> | undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        // first scroll into view: tiles flip into place, outer edges first
        TILES.forEach((tile, i) => {
          timeouts.push(setTimeout(() => setTile(i, false), tile.delay));
        });

        // then the edges keep crawling: random tiles flip over and back
        timeouts.push(
          setTimeout(() => {
            flicker = setInterval(() => {
              if (!alive) return;
              const i = Math.floor(Math.random() * TILES.length);
              setTile(i, true);
              timeouts.push(
                setTimeout(
                  () => {
                    if (alive) setTile(i, false);
                  },
                  800 + Math.random() * 2200,
                ),
              );
            }, 350);
          }, 2400),
        );
      },
      { threshold: 0.35 },
    );
    observer.observe(el);

    return () => {
      alive = false;
      observer.disconnect();
      timeouts.forEach(clearTimeout);
      if (flicker) clearInterval(flicker);
    };
  }, []);

  return (
    <div className="pt-[96px]">
      <div
        ref={bandRef}
        data-banner
        className="relative h-[150px] bg-irrex lg:h-[250px]"
      >
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          {TILES.map((tile, i) => (
            <FlipTile key={i} tile={tile} flipped={flipped[i]} />
          ))}
        </div>

        <Spider />
      </div>

      <Reveal>
        <p className="mt-[31px] text-center text-[16px] font-bold text-irrex lg:mt-[38px]">
          {t("banner")}
        </p>
      </Reveal>
    </div>
  );
}
