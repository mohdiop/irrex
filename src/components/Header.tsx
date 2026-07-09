"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useContactModal } from "./ContactModal";
import { CloseIcon, IrrexLogoIcon, MenuIcon } from "./icons";

function LangSwitcher({ className = "" }: { className?: string }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className={`flex items-center gap-1 text-[14px] ${className}`}>
      <span className="text-[#464646]">[</span>
      {(["en", "fr"] as const).map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i > 0 && <span className="text-[#464646]">|</span>}
          <button
            type="button"
            onClick={() => router.replace(pathname, { locale: l })}
            className={`cursor-pointer transition-colors ${
              locale === l ? "font-bold text-irrex" : "text-steel hover:text-fog"
            }`}
          >
            {l}
          </button>
        </span>
      ))}
      <span className="text-[#464646]">]</span>
    </div>
  );
}

export default function Header() {
  const t = useTranslations("header");
  const { open } = useContactModal();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    {
      href: "#services",
      keyword: t("servicesKeyword"),
      label: t("services"),
      wrap: null,
    },
    {
      href: "#who-we-are",
      keyword: t("whoWeAreKeyword"),
      label: t("whoWeAre"),
      wrap: null,
    },
    { href: "#projects", keyword: null, label: t("projects"), wrap: "{}" },
  ];

  const closeAnd = (fn?: () => void) => {
    setMenuOpen(false);
    fn?.();
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-steel/40 bg-ink">
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center px-[30px] lg:px-[71px]">
        <a href="#top" aria-label="Irrex">
          <IrrexLogoIcon className="h-8 w-[17px]" />
        </a>

        <nav className="ml-[100px] hidden items-center gap-10 text-[16px] lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group whitespace-nowrap"
            >
              {item.wrap ? (
                <>
                  <span className="text-[#464646]">{"{"}</span>
                  <span className="text-steel transition-colors group-hover:text-irrex">
                    {item.label}
                  </span>
                  <span className="text-[#464646]">{"}"}</span>
                </>
              ) : (
                <>
                  <span className="font-bold text-[#464646]">
                    {item.keyword}
                  </span>{" "}
                  <span className="text-steel transition-colors group-hover:text-irrex">
                    {item.label}
                  </span>
                </>
              )}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-5">
          <LangSwitcher className="hidden lg:flex" />
          <button
            type="button"
            onClick={open}
            className="h-8 cursor-pointer bg-irrex px-4 text-[14px] font-bold text-ink transition-opacity hover:opacity-85 lg:h-12 lg:px-8 lg:text-[16px]"
          >
            {t("contact")}
          </button>
          <button
            type="button"
            aria-label="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="cursor-pointer text-fog lg:hidden"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-6 border-b border-steel/40 bg-ink px-[30px] py-8 text-[16px] lg:hidden">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => closeAnd()}
              className="text-steel"
            >
              {item.wrap ? (
                <>
                  <span className="text-[#464646]">{"{"}</span>
                  {item.label}
                  <span className="text-[#464646]">{"}"}</span>
                </>
              ) : (
                <>
                  <span className="font-bold text-[#464646]">
                    {item.keyword}
                  </span>{" "}
                  {item.label}
                </>
              )}
            </a>
          ))}
          <LangSwitcher />
        </nav>
      )}
    </header>
  );
}
