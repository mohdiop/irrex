"use client";

import { useTranslations } from "next-intl";
import Reveal from "./Reveal";

export default function Clients() {
  const t = useTranslations("clients");

  return (
    <section className="mx-auto max-w-[1280px] px-[30px] pt-[86px] lg:px-[71px]">
      <Reveal>
        <p className="text-[15px] text-irrex lg:text-[20px]">{t("command")}</p>
      </Reveal>

      <div className="mt-[52px] grid gap-[45px] sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-[119px]">
        <Reveal>
          <div className="relative">
            <span className="absolute -top-4 left-[30px] flex h-8 w-[127px] items-center justify-center bg-irrex text-[16px] font-bold text-ink">
              {t("client0Chip")}
            </span>
            <div className="flex h-[150px] items-center justify-center border border-deco">
              <span className="text-[24px] font-bold text-fog lg:text-[32px]">
                {t("client0Name")}
              </span>
            </div>
          </div>
        </Reveal>

        {[t("client1"), t("client2")].map((label, i) => (
          <Reveal key={label} delay={(i + 1) * 120}>
            <div className="flex h-[150px] items-center justify-center border border-dashed border-deco">
              <span className="text-[16px] text-deco">{label}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
