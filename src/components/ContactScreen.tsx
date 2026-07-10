"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import SectionHeading from "./SectionHeading";
import { prefersReducedMotion } from "@/hooks/useInView";
import {
  ArrowDownLongIcon,
  ArrowLeftLongIcon,
  FileTextIcon,
  ListUnorderedIcon,
  MailIcon,
  User3Icon,
} from "./icons";

const FIELD_SHELL =
  "group flex gap-3 border border-transparent bg-field px-3 transition-colors focus-within:border-irrex";
const FIELD_INPUT =
  "min-w-0 flex-1 bg-transparent text-[14px] text-fog caret-irrex outline-none placeholder:text-steel/60";
/* the select has no native caret, so it keeps a blinking bar while focused */
const SELECT_CARET =
  "h-7 w-px shrink-0 bg-irrex opacity-0 group-focus-within:animate-blink group-focus-within:opacity-100";

const MESSAGE_MAX = 1000;

const BOOT_LINES = [
  "$ irrex --contact",
  "> resolving module contact_form@1.0.0 …",
  "> mounting /contact …",
];

/* deliberate ~1.3s boot latency so the terminal loading sequence is visible */
function BootLoader({ lines, filled }: { lines: number; filled: boolean }) {
  return (
    <div className="flex min-h-[60vh] items-center px-[30px] lg:px-[71px]">
      <div className="w-full max-w-[420px] text-[13px] lg:text-[14px]">
        {BOOT_LINES.slice(0, lines).map((line, i) => (
          <p
            key={line}
            className={i === 0 ? "text-irrex" : "mt-2 text-steel"}
          >
            {line}
          </p>
        ))}
        <div className="mt-5 h-[6px] w-full border border-deco p-px">
          <div
            className="h-full bg-irrex transition-[width] duration-700 ease-out"
            style={{ width: filled ? "100%" : "0%" }}
          />
        </div>
        <p className="mt-3 flex items-center gap-2 text-steel">
          {filled ? "ready." : "loading…"}
          <span className="inline-block h-[0.85em] w-[0.5em] animate-blink bg-irrex" />
        </p>
      </div>
    </div>
  );
}

function TerminalChrome({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-deco bg-field px-4 py-3">
      <span className="size-[10px] rounded-full bg-steel/40" />
      <span className="size-[10px] rounded-full bg-steel/40" />
      <span className="size-[10px] rounded-full bg-irrex" />
      <p className="ml-2 text-[12px] text-steel">{name}</p>
      <p className="ml-auto text-[12px] text-[#464646]">utf-8</p>
    </div>
  );
}

function ContactForm() {
  const t = useTranslations("contactPage");
  const [submitted, setSubmitted] = useState(false);
  const [subject, setSubject] = useState("");
  const [messageLen, setMessageLen] = useState(0);

  if (submitted) {
    return (
      <div className="p-6 text-[13px] sm:p-9 lg:text-[14px]">
        <p className="text-irrex">$ irrex send ./new_message.txt</p>
        <p className="mt-3 text-fog">
          {"> "}
          {t("sentTitle")} <span className="text-irrex">✓</span>
        </p>
        <p className="mt-3 text-steel">{t("notWired")}</p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href="mailto:contact@irrex.tech"
            className="flex h-12 items-center justify-center border border-irrex bg-irrex px-8 text-[14px] font-bold text-ink transition-colors hover:bg-ink hover:text-irrex"
          >
            {t("writeEmail")}
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setSubject("");
              setMessageLen(0);
            }}
            className="cursor-pointer text-left text-steel transition-colors hover:text-irrex"
          >
            $ reset --form
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="p-6 sm:p-9"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid gap-6 sm:grid-cols-2 sm:gap-[30px]">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-3 block text-[15px] font-bold text-fog"
          >
            {t("fullName")}
          </label>
          <div className={`h-12 items-center ${FIELD_SHELL}`}>
            <User3Icon className="shrink-0 text-irrex" />
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              className={FIELD_INPUT}
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="mb-3 block text-[15px] font-bold text-fog"
          >
            {t("email")}
          </label>
          <div className={`h-12 items-center ${FIELD_SHELL}`}>
            <MailIcon className="shrink-0 text-irrex" />
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className={FIELD_INPUT}
            />
          </div>
        </div>
      </div>

      <div className="mt-6">
        <label
          htmlFor="contact-subject"
          className="mb-3 block text-[15px] font-bold text-fog"
        >
          {t("subject")}
        </label>
        <div className={`h-12 items-center ${FIELD_SHELL}`}>
          <ListUnorderedIcon className="shrink-0 text-irrex" />
          <span className={SELECT_CARET} />
          <select
            id="contact-subject"
            name="subject"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className={`min-w-0 flex-1 cursor-pointer appearance-none bg-transparent text-[14px] outline-none [color-scheme:dark] ${
              subject ? "text-fog" : "text-steel/60"
            }`}
          >
            <option value="" disabled>
              {t("subjectPlaceholder")}
            </option>
            <option value="web">{t("subjectWeb")}</option>
            <option value="mobile">{t("subjectMobile")}</option>
            <option value="business">{t("subjectBusiness")}</option>
            <option value="ai">{t("subjectAi")}</option>
            <option value="other">{t("subjectOther")}</option>
          </select>
          <ArrowDownLongIcon
            width={16}
            height={16}
            className="pointer-events-none shrink-0 text-steel transition-colors group-focus-within:text-irrex"
          />
        </div>
        {subject === "other" && (
          <div className={`mt-3 h-12 items-center ${FIELD_SHELL}`}>
            <span className="shrink-0 text-[14px] font-bold text-irrex">
              &gt;
            </span>
            <input
              id="contact-subject-other"
              name="subjectOther"
              type="text"
              required
              autoFocus
              spellCheck={false}
              placeholder={t("subjectOtherPlaceholder")}
              className={FIELD_INPUT}
            />
          </div>
        )}
      </div>

      <div className="mt-6">
        <label
          htmlFor="contact-message"
          className="mb-3 block text-[15px] font-bold text-fog"
        >
          {t("message")}
        </label>
        <div className={`items-start py-3 ${FIELD_SHELL}`}>
          <FileTextIcon className="shrink-0 text-irrex" />
          <textarea
            id="contact-message"
            name="message"
            required
            rows={6}
            maxLength={MESSAGE_MAX}
            onChange={(e) => setMessageLen(e.target.value.length)}
            className={`resize-none ${FIELD_INPUT}`}
          />
        </div>
        <p className="mt-2 text-right text-[11px] text-[#464646]">
          {messageLen}/{MESSAGE_MAX}
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[12px] text-[#464646]">{t("requiredHint")}</p>
        <button
          type="submit"
          className="h-12 w-full cursor-pointer border border-irrex bg-irrex text-[16px] font-bold text-ink transition-colors hover:bg-ink hover:text-irrex sm:w-[200px]"
        >
          {t("submit")}
        </button>
      </div>
    </form>
  );
}

export default function ContactScreen() {
  const t = useTranslations("contactPage");
  const tc = useTranslations("contact");
  const [bootLines, setBootLines] = useState(0);
  const [bootFilled, setBootFilled] = useState(false);
  const [ready, setReady] = useState(false);
  const [bootGone, setBootGone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setReady(true);
      setBootGone(true);
      return;
    }
    const timers = [
      ...BOOT_LINES.map((_, i) =>
        setTimeout(() => setBootLines(i + 1), 120 + i * 240),
      ),
      setTimeout(() => setBootFilled(true), 850),
      setTimeout(() => setReady(true), 1350),
      setTimeout(() => setBootGone(true), 1800),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const channels = [
    {
      label: tc("emailLabel"),
      value: tc("emailValue"),
      href: `mailto:${tc("emailValue")}`,
    },
    {
      label: tc("telLabel"),
      value: tc("telValue"),
      href: `tel:${tc("telValue")}`,
    },
    {
      label: tc("linkedinLabel"),
      value: tc("linkedinValue"),
      href: `https://www.linkedin.com${tc("linkedinValue")}`,
    },
  ];

  return (
    <>
      {!bootGone && (
        <div
          className={`fixed inset-0 z-50 flex items-center bg-ink transition-opacity duration-400 ${
            ready ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <div className="mx-auto w-full max-w-[1280px]">
            <BootLoader lines={bootLines} filled={bootFilled} />
          </div>
        </div>
      )}

      <section
        className={`relative mx-auto max-w-[1280px] overflow-hidden px-[30px] pt-[36px] pb-[110px] transition-all duration-700 lg:px-[71px] lg:pt-[52px] ${
          ready ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <p
          aria-hidden
          className="pointer-events-none absolute top-[10px] right-[-50px] hidden text-[340px] leading-none font-bold text-deco/15 select-none lg:block"
        >
          @
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 text-[13px] lg:text-[14px]">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-steel transition-colors hover:text-irrex"
          >
            <ArrowLeftLongIcon
              width={18}
              height={18}
              className="transition-transform group-hover:-translate-x-1"
            />
            cd ..
          </Link>
          <p className="text-[#464646]">
            ~/irrex/<span className="text-irrex">contact</span>
          </p>
        </div>

        <div className="relative mt-9 lg:mt-12">
          {/* remount once revealed so the scramble/typing plays in view */}
          <SectionHeading
            key={ready ? "revealed" : "booting"}
            chip="sections.last()"
            title="/contact/"
          />
          <p className="mt-5 text-[13px] text-steel lg:text-[15px]">
            {t("comment")}
          </p>
        </div>

        <div className="relative mt-12 lg:mt-16 lg:grid lg:grid-cols-[380px_1fr] lg:gap-[70px]">
          {/* left rail: direct channels, process, availability */}
          <div className="flex flex-col gap-10">
            <div>
              <p className="text-[15px] text-irrex lg:text-[18px]">
                $ irrex --contact
              </p>
              <div className="mt-5 flex flex-col gap-[14px] pl-[23px] text-[13px] lg:text-[14px]">
                {channels.map((line, i) => (
                  <p key={line.label}>
                    <span className="text-steel">
                      {i + 1} {line.label.slice(2)}
                    </span>
                    <a
                      href={line.href}
                      target={
                        line.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        line.href.startsWith("http") ? "noreferrer" : undefined
                      }
                      className="font-bold text-irrex hover:underline"
                    >
                      {line.value}
                    </a>
                  </p>
                ))}
              </div>
            </div>

            <div className="border border-deco">
              <TerminalChrome name="next_steps.txt" />
              <div className="flex flex-col gap-4 p-5 text-[13px] lg:text-[14px]">
                <p>
                  <span className="text-irrex">[1]</span>{" "}
                  <span className="text-fog">{t("next1")}</span>
                </p>
                <p>
                  <span className="text-irrex">[2]</span>{" "}
                  <span className="text-fog">{t("next2")}</span>
                </p>
                <p>
                  <span className="text-irrex">[3]</span>{" "}
                  <span className="text-fog">{t("next3")}</span>
                </p>
              </div>
            </div>

            <p className="flex items-center gap-3 text-[13px] lg:text-[14px]">
              <span className="relative flex size-[10px]">
                <span className="absolute inline-flex h-full w-full animate-ping bg-irrex opacity-50" />
                <span className="relative inline-flex size-[10px] bg-irrex" />
              </span>
              <span className="text-steel">status:</span>
              <span className="font-bold text-irrex">accepting_projects</span>
            </p>
          </div>

          {/* the form, framed like an editor buffer */}
          <div className="mt-12 border border-deco lg:mt-0">
            <TerminalChrome name="new_message.txt" />
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
