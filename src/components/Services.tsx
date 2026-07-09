"use client";

import { useTranslations } from "next-intl";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { useContactModal } from "./ContactModal";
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

export default function Services() {
  const t = useTranslations("services");
  const { open } = useContactModal();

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
            <Reveal key={card.number} delay={(i % 2) * 120}>
              <div className="group flex min-h-[110px] gap-[22px] border border-steel p-[11px] transition-colors hover:border-irrex lg:min-h-[140px]">
                <div className="flex size-10 shrink-0 items-center justify-center border border-irrex text-irrex lg:size-[50px]">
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

      {/* get in touch card */}
      <Reveal>
        <div className="relative mt-[109px] h-[196px] overflow-hidden border border-irrex lg:h-[200px]">
          <div aria-hidden className="hidden lg:block">
            {SQUARES.map(([x, y, size]) => (
              <div
                key={`${x}-${y}`}
                className="absolute bg-irrex"
                style={{ left: x, top: y, width: size, height: size }}
              />
            ))}
          </div>
          <div aria-hidden className="lg:hidden">
            <div className="absolute top-[13px] left-[12px] size-[10px] bg-irrex" />
            <div className="absolute right-[-8px] bottom-[13px] size-[23px] bg-irrex" />
          </div>

          <p
            aria-hidden
            className="absolute top-[147px] left-[168px] hidden text-[12px] font-bold text-deco lg:block"
          >
            {t("rotateComment")}
          </p>
          <p
            aria-hidden
            className="absolute top-[23px] left-[75px] text-[9px] font-bold text-deco lg:hidden"
          >
            {t("rotateComment")}
          </p>

          <div className="flex h-full items-center justify-center">
            <button
              type="button"
              onClick={open}
              className="h-12 w-[200px] -rotate-15 cursor-pointer bg-irrex text-[16px] font-bold text-ink transition-transform duration-300 hover:rotate-0"
            >
              {t("getInTouch")}
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
