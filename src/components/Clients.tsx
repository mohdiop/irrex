"use client";

import { useTranslations } from "next-intl";
import Reveal from "./Reveal";
import { useContactCta } from "@/hooks/useContactCta";

export default function Clients() {
  const t = useTranslations("clients");
  const { open } = useContactCta();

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

        {/* free slots: hover reveals the invitation, click opens the modal */}
        {[t("client1"), t("client2")].map((label, i) => (
          <Reveal key={label} delay={(i + 1) * 120}>
            <button
              type="button"
              onClick={open}
              className="group grid h-[150px] w-full cursor-pointer place-items-center border border-dashed border-deco transition-colors duration-300 hover:border-irrex"
            >
              <span className="col-start-1 row-start-1 text-[16px] text-deco transition-opacity duration-300 group-hover:opacity-0">
                {label}
              </span>
              <span className="col-start-1 row-start-1 text-[16px] text-irrex opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {t("clientHover")}
                <span className="ml-1 inline-block h-[14px] w-[8px] animate-blink bg-irrex align-middle" />
              </span>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
