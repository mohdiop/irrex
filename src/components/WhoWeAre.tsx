"use client";

import { useTranslations } from "next-intl";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const HEX = ["0x72", "0x69", "0x78", "0x00", "0x65", "0x72"];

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
            <div className="hidden gap-[10px] text-[16px] text-deco lg:flex">
              {HEX.map((h, i) => (
                <span key={i}>{h}</span>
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
          <div className="border border-deco">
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
                <span className="text-irrex">$</span> {t("terminalCommand")}
              </p>
              <p>{"​"}</p>
              <p>{`   1  ${t("philosophy1")}`}</p>
              <p>{`   2  ${t("philosophy2")}`}</p>
              <p>{`   3  ${t("philosophy3")}`}</p>
              <p>{`   4  ${t("philosophy4")}`}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
