import { useEffect, useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { LOCALES } from "../../utils/format";

const CODES = { vi: "VI", en: "EN", "zh-Hans": "简体", "zh-Hant": "繁體" };

export default function LanguageSwitcher({ className = "", align = "right" }) {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const listId = useId();
  const current = LOCALES.includes(i18n.language) ? i18n.language : "vi";

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (event) => {
      if (!ref.current?.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        ref.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    ref.current?.querySelector('[aria-selected="true"]')?.focus();
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (locale) => {
    i18n.changeLanguage(locale);
    setOpen(false);
    ref.current?.querySelector("button")?.focus();
  };

  const onListKey = (event) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const items = [...event.currentTarget.querySelectorAll('[role="option"]')];
    const index = items.indexOf(document.activeElement);
    const next = event.key === "ArrowDown" ? (index + 1) % items.length : (index - 1 + items.length) % items.length;
    items[next]?.focus();
  };

  return (
    <div ref={ref} className={`relative ${className || "inline-flex"}`}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${t("language.label")}: ${t(`language.${current}`)}`}
        title={t(`language.${current}`)}
        className="inline-flex h-9 items-center gap-2 rounded-full border-2 border-navy bg-white pl-3 pr-2.5 text-[12px] font-bold text-navy transition hover:bg-navy/5 dark:border-white/50 dark:bg-night-surface dark:text-white dark:hover:bg-white/10"
      >
        <span className="min-w-[1.2em] text-left">{CODES[current]}</span>
        <span aria-hidden="true" className={`text-[9px] transition ${open ? "rotate-180" : ""}`}>
          ▾
        </span>
      </button>

      {open && (
        <ul
          id={listId}
          role="listbox"
          aria-label={t("language.label")}
          onKeyDown={onListKey}
          className={`absolute ${align === "left" ? "left-0" : "right-0"} top-[calc(100%+8px)] z-50 min-w-[170px] overflow-hidden rounded-2xl bg-white py-1.5 shadow-[0_12px_40px_rgba(16,31,107,0.18)] dark:bg-night-surface`}
        >
          {LOCALES.map((locale) => (
            <li key={locale}>
              <button
                type="button"
                role="option"
                aria-selected={locale === current}
                onClick={() => choose(locale)}
                className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-[12.5px] font-semibold text-navy hover:bg-paper focus:bg-paper focus:outline-none dark:text-white dark:hover:bg-white/5 dark:focus:bg-white/5 ${locale === current ? "bg-paper dark:bg-white/5" : ""}`}
              >
                <span className="grow whitespace-nowrap">{t(`language.${locale}`)}</span>
                {locale === current && (
                  <span aria-hidden="true" className="text-[#d99d00] dark:text-yellow">
                    ✓
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
