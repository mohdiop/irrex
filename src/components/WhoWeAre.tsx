"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import Reveal from "./Reveal";
import Scramble from "./Scramble";
import SectionHeading from "./SectionHeading";
import { prefersReducedMotion, useInView } from "@/hooks/useInView";

const HEX = ["0x72", "0x69", "0x78", "0x00", "0x65", "0x72"];

/* the terminal card: types its command, then prints philosophy.txt line by line */
function Terminal() {
  const t = useTranslations("whoWeAre");
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const command = t("terminalCommand");
  const [typedCount, setTypedCount] = useState(0);
  const [shownLines, setShownLines] = useState(0);

  const lines = [
    t("philosophy1"),
    t("philosophy2"),
    t("philosophy3"),
    t("philosophy4"),
  ];

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) {
      setTypedCount(command.length);
      setShownLines(4);
      return;
    }
    if (typedCount < command.length) {
      const timer = setTimeout(() => setTypedCount(typedCount + 1), 45);
      return () => clearTimeout(timer);
    }
    if (shownLines < 4) {
      const timer = setTimeout(
        () => setShownLines(shownLines + 1),
        shownLines === 0 ? 350 : 200,
      );
      return () => clearTimeout(timer);
    }
  }, [inView, typedCount, shownLines, command.length]);

  const typingDone = typedCount >= command.length;

  return (
    <div ref={ref} className="border border-deco">
      <div className="flex items-center gap-[19px] px-[19px] pt-4">
        <span className="flex gap-[10px] lg:gap-[19px]">
          <span className="size-[10px] rounded-full bg-deco lg:size-[15px]" />
          <span className="size-[10px] rounded-full bg-deco lg:size-[15px]" />
          <span className="size-[10px] rounded-full bg-irrex lg:size-[15px]" />
        </span>
        <span className="text-[12px] text-deco lg:text-[16px]">
          {t("terminalTitle")}
        </span>
      </div>
      <div className="px-[19px] pt-[33px] pb-6 text-[12px] leading-normal whitespace-pre text-steel lg:text-[16px]">
        <p>
          <span className="text-irrex">$</span> {command.slice(0, typedCount)}
          {!typingDone && (
            <span className="ml-[2px] inline-block h-[0.85em] w-[0.5em] translate-y-[0.08em] animate-blink bg-irrex" />
          )}
        </p>
        <p>{"​"}</p>
        {lines.map((line, i) => (
          <p
            key={i}
            className={`transition-all duration-300 ${
              shownLines > i
                ? "translate-x-0 opacity-100"
                : "-translate-x-2 opacity-0"
            }`}
          >
            {`   ${i + 1}  ${line}`}
          </p>
        ))}
      </div>
    </div>
  );
}

export default function WhoWeAre() {
  const t = useTranslations("whoWeAre");
  const commentLines = t("commentLines").split("|");

  return (
    <section className="mx-auto max-w-[1280px] px-[30px] pt-[79px] lg:px-[71px]">
      <Reveal>
        <SectionHeading
          id="who-we-are"
          chip={t("chip")}
          title={t("title")}
          aside={
            <div className="hidden gap-[10px] text-[16px] whitespace-pre text-deco lg:flex">
              {HEX.map((h, i) => (
                <Scramble key={i} text={h} />
              ))}
            </div>
          }
        />
      </Reveal>

      <div className="mt-[66px] flex flex-col gap-[57px] lg:flex-row lg:justify-between lg:gap-16">
        <Reveal className="lg:shrink-0">
          <div className="max-w-[600px] text-[14px] leading-normal whitespace-pre-wrap text-steel lg:text-[16px]">
            <p>{"/**"}</p>
            {commentLines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
            <p>{"**/"}</p>
          </div>
        </Reveal>

        <Reveal className="w-full lg:max-w-[477px]">
          <Terminal />
        </Reveal>
      </div>
    </section>
  );
}
