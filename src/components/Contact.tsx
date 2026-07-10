"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { useContactCta } from "@/hooks/useContactCta";
import { prefersReducedMotion } from "@/hooks/useInView";

export default function Contact() {
  const t = useTranslations("contact");
  const { open } = useContactCta();
  const sectionRef = useRef<HTMLElement>(null);
  const atRef = useRef<HTMLParagraphElement>(null);

  // the giant @ drifts slower than the page while the section crosses the viewport
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const section = sectionRef.current;
      const at = atRef.current;
      if (!section || !at) return;
      const r = section.getBoundingClientRect();
      const progress = (window.innerHeight - r.top) / (window.innerHeight + r.height);
      const clamped = Math.min(1, Math.max(0, progress));
      at.style.transform = `translateY(${(clamped - 0.5) * -160}px)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const lines = [
    {
      label: t("emailLabel"),
      value: t("emailValue"),
      href: `mailto:${t("emailValue")}`,
    },
    {
      label: t("telLabel"),
      value: t("telValue"),
      href: `tel:${t("telValue")}`,
    },
    { label: t("baseLabel"), value: t("baseValue"), href: undefined },
    {
      label: t("linkedinLabel"),
      value: t("linkedinValue"),
      href: `https://www.linkedin.com${t("linkedinValue")}`,
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative mx-auto max-w-[1280px] overflow-hidden px-[30px] pt-[103px] pb-[120px] lg:px-[71px] lg:pb-[130px]"
    >
      <p
        ref={atRef}
        aria-hidden
        className="pointer-events-none absolute right-[-30px] bottom-[-180px] text-[300px] leading-none font-bold text-deco/25 will-change-transform lg:right-[-40px] lg:bottom-auto"
      >
        @
      </p>

      <Reveal>
        <SectionHeading id="contact" chip={t("chip")} title={t("title")} />
      </Reveal>

      <div className="relative mt-[85px] flex flex-col gap-[60px] lg:flex-row lg:justify-between lg:gap-16">
        <Reveal>
          <div>
            <p className="text-[15px] text-irrex lg:text-[20px]">
              {t("command")}
            </p>
            <div className="mt-[35px] flex flex-col gap-[20px] pl-[23px] text-[13px] lg:text-[16px]">
              {lines.map((line) => (
                <p key={line.label}>
                  <span className="text-steel">{line.label}</span>
                  {line.href ? (
                    <a
                      href={line.href}
                      target={
                        line.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        line.href.startsWith("http")
                          ? "noreferrer"
                          : undefined
                      }
                      className="font-bold text-irrex hover:underline"
                    >
                      {line.value}
                    </a>
                  ) : (
                    <span className="font-bold text-irrex">{line.value}</span>
                  )}
                </p>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="lg:max-w-[552px]">
            <p className="text-[24px] leading-normal lowercase lg:text-[40px]">
              {t("punchline1")}
              <br />
              <span className="text-irrex">{t("punchline2")}</span>
            </p>
            <p className="mt-[42px] text-[13px] leading-normal text-steel lg:text-[16px]">
              {t("sub1")}
              <br />
              {t("sub2")}
            </p>
            <button
              type="button"
              onClick={open}
              className="mt-[41px] h-12 w-full cursor-pointer border border-irrex bg-irrex text-[16px] font-bold text-ink transition-colors hover:bg-ink hover:text-irrex lg:w-[200px]"
            >
              {t("writeUs")}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
