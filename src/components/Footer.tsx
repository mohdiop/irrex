"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const LINKS = [
  { key: "section0", href: "#top" },
  { key: "section1", href: "#services" },
  { key: "section2", href: "#who-we-are" },
  { key: "section3", href: "#projects" },
] as const;

export default function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="border-t border-deco">
      <div className="mx-auto flex max-w-[1280px] flex-col px-[30px] py-[38px] lg:px-[71px]">
        <img
          src="/irrex-wordmark.svg"
          alt="Irrex Consulting"
          className="h-[54px] w-[159px] lg:h-20 lg:w-[235px]"
        />
        <p className="mt-[18px] text-[13px] lowercase text-steel lg:text-[14px]">
          {t("tagline")}
        </p>

        <div className="mt-[64px] flex flex-col gap-[50px] lg:mt-[92px] lg:flex-row lg:items-center lg:justify-between lg:gap-0">
          <nav className="order-1 flex flex-col gap-[50px] text-[16px] text-irrex lg:order-2 lg:flex-row">
            {LINKS.map((link) => (
              <Link
                key={link.key}
                href={`/${link.href}`}
                className="transition-colors hover:text-fog"
              >
                {t(link.key)}
              </Link>
            ))}
          </nav>
          <p className="order-2 text-[16px] text-steel lg:order-1">
            {t("copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}
