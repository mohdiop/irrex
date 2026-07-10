"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useContactCta } from "@/hooks/useContactCta";
import { IrrexLogoIcon } from "./icons";

/* hamburger that morphs into a cross: outer bars rotate to the center, middle bar fades */
function BurgerIcon({ open }: { open: boolean }) {
  const bar =
    "absolute left-[2px] h-[2px] w-[20px] bg-current transition-all duration-300 ease-in-out";

  return (
    <span className="relative block size-6">
      <span
        className={`${bar} ${open ? "top-[11px] rotate-45" : "top-[5px]"}`}
      />
      <span className={`${bar} top-[11px] ${open ? "scale-x-0 opacity-0" : ""}`} />
      <span
        className={`${bar} ${open ? "top-[11px] -rotate-45" : "top-[17px]"}`}
      />
    </span>
  );
}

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
  const { open } = useContactCta();
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoJolt, setLogoJolt] = useState(0);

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
        <Link
          href="/"
          aria-label="Irrex"
          onClick={() => setLogoJolt((n) => n + 1)}
        >
          {/* key remount restarts the bar-shake animation on every click */}
          <IrrexLogoIcon
            key={logoJolt}
            className={`h-8 w-[17px] ${logoJolt ? "logo-jolt" : ""}`}
          />
        </Link>

        <nav className="ml-[100px] hidden items-center gap-10 text-[16px] lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={`/${item.href}`}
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
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-5">
          <LangSwitcher className="hidden lg:flex" />
          <button
            type="button"
            onClick={open}
            className="h-8 cursor-pointer border border-irrex bg-irrex px-4 text-[14px] font-bold text-ink transition-colors hover:bg-ink hover:text-irrex lg:h-12 lg:px-8 lg:text-[16px]"
          >
            {t("contact")}
          </button>
          <button
            type="button"
            aria-label="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="cursor-pointer text-fog transition-colors hover:text-irrex lg:hidden"
          >
            <BurgerIcon open={menuOpen} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-6 border-b border-steel/40 bg-ink px-[30px] py-8 text-[16px] lg:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={`/${item.href}`}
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
            </Link>
          ))}
          <LangSwitcher />
        </nav>
      )}
    </header>
  );
}
