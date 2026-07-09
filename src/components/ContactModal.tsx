"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useTranslations } from "next-intl";
import { CloseIcon, FileTextIcon, MailIcon, User3Icon } from "./icons";

const ContactModalContext = createContext<{ open: () => void }>({
  open: () => {},
});

export function useContactModal() {
  return useContext(ContactModalContext);
}

export function ContactModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  return (
    <ContactModalContext.Provider value={{ open }}>
      {children}
      {isOpen && <ContactModal onClose={close} />}
    </ContactModalContext.Provider>
  );
}

function ContactModal({ onClose }: { onClose: () => void }) {
  const t = useTranslations("modal");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t("title")}
    >
      <div
        className="relative w-full max-w-[700px] border border-deco bg-ink p-6 sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t("close")}
          className="absolute top-4 right-4 cursor-pointer text-steel transition-colors hover:text-irrex"
        >
          <CloseIcon width={20} height={20} />
        </button>

        <h2 className="text-[24px] font-bold text-irrex sm:text-[32px]">
          {t("title")}
        </h2>

        <form
          className="mt-8 sm:mt-10"
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
        >
          <div className="grid gap-6 sm:grid-cols-2 sm:gap-[30px]">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-3 block text-[16px] font-bold text-fog"
              >
                {t("fullName")}
              </label>
              <div className="flex h-12 items-center gap-3 border border-irrex bg-field px-3">
                <User3Icon className="shrink-0 text-fog" />
                <span className="h-7 w-px shrink-0 bg-irrex" />
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  className="min-w-0 flex-1 bg-transparent text-[14px] text-fog outline-none"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="mb-3 block text-[16px] font-bold text-fog"
              >
                {t("email")}
              </label>
              <div className="flex h-12 items-center gap-3 bg-field px-3 focus-within:border focus-within:border-irrex">
                <MailIcon className="shrink-0 text-fog" />
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  className="min-w-0 flex-1 bg-transparent text-[14px] text-fog outline-none"
                />
              </div>
            </div>
          </div>

          <div className="mt-6">
            <label
              htmlFor="contact-message"
              className="mb-3 block text-[16px] font-bold text-fog"
            >
              {t("message")}
            </label>
            <div className="flex gap-3 bg-field px-3 py-3 focus-within:outline focus-within:outline-irrex">
              <FileTextIcon className="shrink-0 text-fog" />
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                className="min-w-0 flex-1 resize-none bg-transparent text-[14px] text-fog outline-none"
              />
            </div>
          </div>

          {submitted && (
            <p className="mt-4 text-[13px] text-steel">{t("notWired")}</p>
          )}

          <button
            type="submit"
            className="mt-6 h-12 w-full cursor-pointer bg-irrex text-[16px] font-bold text-ink transition-opacity hover:opacity-85"
          >
            {t("submit")}
          </button>
        </form>
      </div>
    </div>
  );
}
