"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { useContactCta } from "@/hooks/useContactCta";
import { prefersReducedMotion, useInView } from "@/hooks/useInView";
import {
  MacIcon,
  SmartphoneIcon,
  SparklingIcon,
  Window2Icon,
} from "./icons";

const CARDS = [
  { number: "001", icon: Window2Icon, title: "card1Title", desc: "card1Desc" },
  { number: "010", icon: MacIcon, title: "card2Title", desc: "card2Desc" },
  {
    number: "011",
    icon: SmartphoneIcon,
    title: "card3Title",
    desc: "card3Desc",
  },
  {
    number: "100",
    icon: SparklingIcon,
    title: "card4Title",
    desc: "card4Desc",
  },
] as const;

/* scattered squares of the "get in touch" card: x, y, size (1138x200 canvas) */
const SQUARES: Array<[number, number, number]> = [
  [23, 94, 80],
  [322, 94, 10],
  [958, 59, 60],
  [1075, 139, 35],
  [784, 124, 25],
  [138, 39, 20],
];

/* the get-in-touch band: squares pop in at random, the rotate() comment tracks the button */
function GetInTouch() {
  const t = useTranslations("services");
  const { open } = useContactCta();
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const [shown, setShown] = useState<boolean[]>(() =>
    SQUARES.map(() => false),
  );
  const [deg, setDeg] = useState(15);
  const degRef = useRef(15);
  const degRaf = useRef(0);
  const btnRef = useRef<HTMLButtonElement>(null);
  const gyroActive = useRef(false);

  const setSquare = (i: number, value: boolean) =>
    setShown((prev) => {
      if (prev[i] === value) return prev;
      const next = [...prev];
      next[i] = value;
      return next;
    });

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) {
      setShown(SQUARES.map(() => true));
      return;
    }
    let alive = true;
    const timers: Array<ReturnType<typeof setTimeout>> = [];

    // squares pop in one by one, in shuffled order
    const order = SQUARES.map((_, i) => i).sort(() => Math.random() - 0.5);
    order.forEach((idx, i) => {
      timers.push(
        setTimeout(() => setSquare(idx, true), 150 + i * 160 + Math.random() * 140),
      );
    });

    // then the band keeps breathing: a random square blinks out and pops back
    const idle = setInterval(() => {
      if (!alive) return;
      const i = Math.floor(Math.random() * SQUARES.length);
      setSquare(i, false);
      timers.push(setTimeout(() => alive && setSquare(i, true), 500));
    }, 2600);

    return () => {
      alive = false;
      timers.forEach(clearTimeout);
      clearInterval(idle);
    };
  }, [inView]);

  // on touch devices the phone's gyroscope drives the button's tilt:
  // at 15° of device roll the button sits level, beyond it leans the other way
  useEffect(() => {
    if (!window.matchMedia("(pointer: coarse)").matches) return;
    if (typeof DeviceOrientationEvent === "undefined") return;
    if (prefersReducedMotion()) return;

    const onOrientation = (e: DeviceOrientationEvent) => {
      const btn = btnRef.current;
      if (!btn || e.gamma === null) return;
      gyroActive.current = true;
      const target = Math.max(-40, Math.min(40, -15 + e.gamma));
      // inline standalone `rotate` overrides the -rotate-15 class; the button's
      // 300ms transition smooths the sensor stream into a trailing motion
      btn.style.rotate = `${target}deg`;
      const rounded = Math.round(-target);
      if (rounded !== degRef.current) {
        degRef.current = rounded;
        setDeg(rounded);
      }
    };

    // iOS only delivers orientation events after an explicit user-gesture request
    const requestPermission = () => {
      const request = (
        DeviceOrientationEvent as unknown as {
          requestPermission?: () => Promise<"granted" | "denied">;
        }
      ).requestPermission;
      request?.().catch(() => {});
    };

    window.addEventListener("deviceorientation", onOrientation);
    window.addEventListener("touchstart", requestPermission, { once: true });
    return () => {
      window.removeEventListener("deviceorientation", onOrientation);
      window.removeEventListener("touchstart", requestPermission);
    };
  }, []);

  // the decorative comment counts the button's live rotation: 15deg -> 0deg
  const animateDeg = (to: number) => {
    if (gyroActive.current) return; // the gyroscope owns the tilt on mobile
    cancelAnimationFrame(degRaf.current);
    if (prefersReducedMotion()) {
      degRef.current = to;
      setDeg(to);
      return;
    }
    const from = degRef.current;
    const start = performance.now();
    const duration = 300;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      degRef.current = from + (to - from) * eased;
      setDeg(Math.round(degRef.current));
      if (p < 1) degRaf.current = requestAnimationFrame(tick);
    };
    degRaf.current = requestAnimationFrame(tick);
  };

  useEffect(() => () => cancelAnimationFrame(degRaf.current), []);

  const rotateComment = `transform: rotate(${deg}deg);`;

  return (
    <div
      ref={ref}
      className="relative mt-[109px] h-[196px] overflow-hidden border border-irrex lg:h-[200px]"
    >
      <div aria-hidden className="hidden lg:block">
        {SQUARES.map(([x, y, size], i) => (
          <div
            key={`${x}-${y}`}
            className={`absolute bg-irrex transition-transform duration-500 ease-out ${
              shown[i] ? "scale-100" : "scale-0"
            }`}
            style={{ left: x, top: y, width: size, height: size }}
          />
        ))}
      </div>
      <div aria-hidden className="lg:hidden">
        <div
          className={`absolute top-[13px] left-[12px] size-[10px] bg-irrex transition-transform duration-500 ease-out ${
            shown[0] ? "scale-100" : "scale-0"
          }`}
        />
        <div
          className={`absolute right-[-8px] bottom-[13px] size-[23px] bg-irrex transition-transform duration-500 ease-out ${
            shown[1] ? "scale-100" : "scale-0"
          }`}
        />
      </div>

      <p
        aria-hidden
        className="absolute top-[147px] left-[168px] hidden text-[12px] font-bold text-deco lg:block"
      >
        {rotateComment}
      </p>
      <p
        aria-hidden
        className="absolute top-[23px] left-[75px] text-[9px] font-bold text-deco lg:hidden"
      >
        {rotateComment}
      </p>

      <div className="flex h-full items-center justify-center">
        <button
          ref={btnRef}
          type="button"
          onClick={open}
          onPointerEnter={() => animateDeg(0)}
          onPointerLeave={() => animateDeg(15)}
          className="h-12 w-[200px] -rotate-15 cursor-pointer border border-irrex bg-irrex text-[16px] font-bold text-ink transition-all duration-300 hover:rotate-0 hover:bg-ink hover:text-irrex"
        >
          {t("getInTouch")}
        </button>
      </div>
    </div>
  );
}

export default function Services() {
  const t = useTranslations("services");

  return (
    <section className="mx-auto max-w-[1280px] px-[30px] pt-[89px] lg:px-[71px]">
      <Reveal>
        <SectionHeading id="services" chip={t("chip")} title={t("title")} />
      </Reveal>

      <Reveal>
        <p className="mt-[59px] text-[24px] leading-normal lg:text-[40px]">
          {t("taglinePre")}
          <span className="text-irrex">{t("taglineHighlight")}</span>
          <br className="hidden lg:block" />
          {t("taglinePost")}
        </p>
      </Reveal>

      <Reveal>
        <p className="mt-[51px] max-w-[600px] text-[14px] leading-normal text-steel lg:text-[20px]">
          {t("comment")}
        </p>
      </Reveal>

      <div className="mt-[51px] grid gap-[21px] lg:grid-cols-2 lg:gap-x-16 lg:gap-y-[65px]">
        {CARDS.map((card, i) => {
          const CardIcon = card.icon;
          return (
            <Reveal key={card.number} delay={i * 100}>
              <div className="group flex min-h-[110px] gap-[22px] border border-steel p-[11px] transition-colors hover:border-irrex lg:min-h-[140px]">
                <div className="flex size-10 shrink-0 items-center justify-center border border-irrex text-irrex transition-colors duration-300 group-hover:bg-irrex group-hover:text-ink lg:size-[50px]">
                  <CardIcon />
                </div>
                <div className="pt-[7px]">
                  <p className="text-[16px] lowercase lg:text-[20px]">
                    <span className="text-irrex">{card.number}</span>
                    <span className="ml-[15px] text-fog">{t(card.title)}</span>
                  </p>
                  <p className="mt-[18px] max-w-[435px] text-[13px] lowercase leading-normal text-steel lg:text-[16px]">
                    {t(card.desc)}
                  </p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal>
        <GetInTouch />
      </Reveal>
    </section>
  );
}
