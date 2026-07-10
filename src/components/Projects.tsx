"use client";

import { useTranslations } from "next-intl";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { useContactCta } from "@/hooks/useContactCta";
import { AddLargeIcon, ArrowRightLongIcon } from "./icons";

const NAFA = "#febf10";

export default function Projects() {
  const t = useTranslations("projects");
  const { open } = useContactCta();

  const modules = [
    {
      name: t("module1Name"),
      desc: t("module1Desc"),
      status: t("module1Status"),
      available: true,
    },
    {
      name: t("module2Name"),
      desc: t("module2Desc"),
      status: t("module2Status"),
      available: false,
    },
    {
      name: t("module3Name"),
      desc: t("module3Desc"),
      status: t("module3Status"),
      available: false,
    },
  ];

  return (
    <section className="mx-auto max-w-[1280px] px-[30px] pt-[101px] lg:px-[71px]">
      <Reveal>
        <SectionHeading
          id="projects"
          chip={t("chip")}
          title={t("title")}
          aside={
            <div className="text-[16px] leading-normal text-deco">
              <p>{t("consoleLog")}</p>
              <p>{t("consoleResult")}</p>
            </div>
          }
        />
      </Reveal>

      <div className="mt-[103px] grid items-start gap-[68px] lg:grid-cols-2 lg:gap-[68px]">
        {/* nafa card */}
        <Reveal>
          <div className="relative">
            <span
              className="absolute -top-4 left-[15px] z-10 flex h-8 w-[167px] items-center justify-center text-[16px] text-ink lg:left-10"
              style={{ backgroundColor: NAFA }}
            >
              {t("nafaChip")}
            </span>
            <div
              className="border px-[15px] pt-[65px] pb-10 lg:px-[50px]"
              style={{ borderColor: NAFA }}
            >
              <img
                src="/nafa-logo.svg"
                alt="Nafa"
                className="h-12 w-40"
              />
              <p className="mt-[40px] max-w-[400px] text-[13px] leading-normal text-steel lg:text-[16px]">
                {t("nafaDesc")}
              </p>

              <div className="mt-[30px]">
                {modules.map((mod) => (
                  <div
                    key={mod.name}
                    className="border-t border-deco py-4"
                  >
                    <div className="flex items-center justify-between">
                      <p className="flex items-center gap-[17px] text-[16px]">
                        <span
                          className={mod.available ? "font-bold" : "text-fog"}
                          style={mod.available ? { color: NAFA } : undefined}
                        >
                          {mod.name}
                        </span>
                        {mod.available && (
                          <ArrowRightLongIcon
                            className="text-fog"
                            width={24}
                            height={24}
                          />
                        )}
                      </p>
                      <span
                        className={`flex h-6 w-[100px] items-center justify-center text-[12px] ${
                          mod.available ? "text-ink" : "bg-deco text-fog"
                        }`}
                        style={
                          mod.available ? { backgroundColor: NAFA } : undefined
                        }
                      >
                        {mod.status}
                      </span>
                    </div>
                    <p className="mt-[15px] text-[12px] text-steel">
                      {mod.desc}
                    </p>
                  </div>
                ))}
              </div>

              <a
                href="#"
                className="group mt-[50px] flex h-12 w-[200px] items-center justify-center gap-[20px] text-[16px] font-bold text-ink transition-opacity hover:opacity-90"
                style={{ backgroundColor: NAFA }}
              >
                {t("seeNafa")}
                <ArrowRightLongIcon
                  width={24}
                  height={24}
                  className="transition-transform duration-300 group-hover:translate-x-2"
                />
              </a>
            </div>
          </div>
        </Reveal>

        {/* undefined slots: hover reveals the invitation, click opens the modal */}
        <div className="flex flex-col gap-[45px] lg:h-[622px] lg:justify-between lg:gap-0">
          {[t("undefined1"), t("undefined2")].map((label, i) => (
            <Reveal key={label} delay={i * 120}>
              <button
                type="button"
                onClick={open}
                className="group grid h-[196px] w-full cursor-pointer place-items-center border border-dashed border-deco transition-colors duration-300 hover:border-irrex lg:h-[277px]"
              >
                <span className="col-start-1 row-start-1 text-[16px] text-deco transition-opacity duration-300 group-hover:opacity-0">
                  {label}
                </span>
                <span className="col-start-1 row-start-1 text-[16px] text-irrex opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {t("undefinedHover")}
                  <span className="ml-1 inline-block h-[14px] w-[8px] animate-blink bg-irrex align-middle" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal>
        <button
          type="button"
          onClick={open}
          className="mx-auto mt-[112px] flex h-12 w-full cursor-pointer items-center justify-center gap-[25px] border border-irrex bg-irrex text-[16px] font-bold text-ink transition-colors hover:bg-ink hover:text-irrex lg:w-[300px]"
        >
          <AddLargeIcon width={24} height={24} />
          {t("addYourProject")}
        </button>
      </Reveal>
    </section>
  );
}
