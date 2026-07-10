"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useContactCta } from "@/hooks/useContactCta";
import { ArrowDownLongIcon } from "./icons";

/* 50px grid cells of the right-side decoration, relative to a 344x491 canvas */
const CELLS: Array<{ x: number; y: number }> = [
  { x: 294, y: 49 },
  { x: 245, y: 49 },
  { x: 196, y: 49 },
  { x: 196, y: 0 },
  { x: 147, y: 49 },
  { x: 147, y: 98 },
  { x: 196, y: 98 },
  { x: 245, y: 98 },
  { x: 245, y: 147 },
  { x: 245, y: 196 },
  { x: 196, y: 196 },
  { x: 147, y: 196 },
  { x: 147, y: 245 },
  { x: 294, y: 245 },
  { x: 147, y: 294 },
  { x: 196, y: 392 },
  { x: 245, y: 392 },
  { x: 294, y: 392 },
  { x: 98, y: 196 },
  { x: 49, y: 245 },
  { x: 98, y: 294 },
  { x: 147, y: 343 },
  { x: 98, y: 392 },
  { x: 49, y: 441 },
  { x: 0, y: 294 },
  { x: 245, y: 245 },
  { x: 245, y: 294 },
];

const CODE_WORDS = [
  "0xFF",
  "HTTPS",
  "true",
  "404",
  "500",
  "await",
  "async",
  "NaN",
  "pull",
  "void",
  "null",
  "fun",
  "GET",
  "init",
  "push",
  "sudo",
  "=>",
  "::",
  "0x00",
  "git",
  "POST",
  "TCP",
  "bool",
  "&&",
];

type CellFill = { word: string; alpha: number };

function GridCell({ x, y }: { x: number; y: number }) {
  const [fill, setFill] = useState<CellFill | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const ignite = () => {
    if (timer.current) clearTimeout(timer.current);
    setFill({
      word: CODE_WORDS[Math.floor(Math.random() * CODE_WORDS.length)],
      alpha: 0.15 + Math.random() * 0.85,
    });
    timer.current = setTimeout(() => setFill(null), 1600);
  };

  // occasionally the cell lights up on its own, like idle activity on a grid
  useEffect(() => {
    let alive = true;
    let idle: ReturnType<typeof setTimeout>;
    const schedule = () => {
      idle = setTimeout(
        () => {
          if (!alive) return;
          ignite();
          schedule();
        },
        8000 + Math.random() * 25000,
      );
    };
    schedule();
    return () => {
      alive = false;
      clearTimeout(idle);
      if (timer.current) clearTimeout(timer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      onPointerEnter={ignite}
      className="pointer-events-auto absolute flex size-[50px] items-center justify-center border border-deco transition-colors duration-700"
      style={{
        left: x,
        top: y,
        backgroundColor: fill
          ? `rgba(181, 247, 15, ${fill.alpha})`
          : "transparent",
      }}
    >
      <span
        className={`text-[12px] leading-none font-bold transition-opacity duration-500 ${
          fill && fill.alpha > 0.45 ? "text-ink" : "text-irrex"
        } ${fill ? "opacity-100" : "opacity-0"}`}
      >
        {fill?.word ?? ""}
      </span>
    </div>
  );
}

function useTypewriter(words: string[]) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex % words.length];
    let delay: number;

    if (!deleting && text === word) {
      delay = 2200;
    } else if (deleting && text === "") {
      delay = 400;
    } else {
      delay = deleting ? 45 : 90;
    }

    const timer = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, wordIndex, words]);

  return text;
}

function EchoLine({
  text,
  className = "",
  reverse = false,
}: {
  text: string;
  className?: string;
  reverse?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 overflow-hidden ${className}`}
    >
      <div
        className={`echo-marquee flex w-max text-[96px] leading-none whitespace-nowrap text-white opacity-[0.03] ${
          reverse ? "echo-marquee-reverse" : ""
        }`}
      >
        <span className="pr-[120px]">{text}</span>
        <span className="pr-[120px]">{text}</span>
      </div>
    </div>
  );
}

export default function Hero() {
  const t = useTranslations("hero");
  const { open } = useContactCta();
  const words = t("typewriterWords").split("|");
  const typed = useTypewriter(words);

  return (
    <section id="top" className="relative overflow-hidden pt-[72px]">
      {/* giant echo text drifting behind everything */}
      <EchoLine text={t("echo")} className="top-[40px]" />
      <EchoLine text={t("echo")} className="top-[190px]" reverse />

      <div className="relative mx-auto max-w-[1280px] px-[30px] lg:px-[71px]">
        <div className="pt-[110px] pb-[60px] lg:pt-[180px] lg:pb-[47px]">
          <h1 className="text-[28px] leading-normal lg:max-w-[640px] lg:text-[48px]">
            {t("headingPre")}
            <span className="text-irrex">{t("headingHighlight")}</span>
            {t("headingPost")}
          </h1>

          <p className="mt-[60px] flex items-center text-[12px] lg:mt-[47px] lg:text-[20px]">
            <span className="lowercase text-steel">{t("typewriterPrefix")}</span>
            <span className="ml-2 uppercase text-irrex">{typed}</span>
            <span className="ml-1 inline-block h-[24px] w-[9px] animate-blink bg-irrex" />
          </p>

          <div className="mt-[55px] flex flex-col gap-[33px] sm:flex-row sm:gap-11">
            <button
              type="button"
              onClick={open}
              className="h-12 w-full cursor-pointer border border-irrex bg-irrex text-[16px] font-bold text-ink transition-colors hover:bg-ink hover:text-irrex sm:w-[200px]"
            >
              {t("startWithUs")}
            </button>
            <a
              href="#projects"
              className="flex h-12 w-full items-center justify-center border border-fog text-[16px] font-bold text-fog transition-colors hover:border-irrex hover:text-irrex sm:w-[200px]"
            >
              {t("ourRealizations")}
            </a>
          </div>

          <a
            href="#services"
            className="mt-[77px] hidden w-fit flex-col gap-[17px] text-[16px] text-steel transition-colors hover:text-irrex lg:flex"
          >
            <span>{'services.scrollIntoView({ behavior: "smooth", block: "start", });'}</span>
            <ArrowDownLongIcon className="mx-auto animate-bounce" />
          </a>
          <a
            href="#services"
            aria-label="scroll"
            className="mx-auto mt-[70px] block w-fit text-fog lg:hidden"
          >
            <ArrowDownLongIcon width={32} height={32} className="animate-bounce" />
          </a>
        </div>

        {/* right-side interactive pixel grid: hover a cell to light it up */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-[95px] right-0 hidden h-[491px] w-[344px] lg:block"
        >
          {CELLS.map((cell) => (
            <GridCell key={`${cell.x}-${cell.y}`} x={cell.x} y={cell.y} />
          ))}
        </div>
      </div>
    </section>
  );
}
