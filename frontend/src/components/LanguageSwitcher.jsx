import { useEffect, useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { LOCALES } from "../utils/format";

const CODES = { vi: "VI", en: "EN", "zh-Hans": "简", "zh-Hant": "繁" };

function Flag({ locale }) {
  const clipId = useId();
  const common = { viewBox: "0 0 30 20", className: "h-[15px] w-[22px] shrink-0 rounded-[3px] shadow-[0_0_0_1px_rgba(16,31,107,0.12)]", "aria-hidden": true };

  if (locale === "vi") {
    return (
      <svg {...common}>
        <rect width="30" height="20" fill="#DA251D" />
        <path fill="#FFFF00" d="M15 4.2l1.35 4.15h4.36l-3.53 2.56 1.35 4.15L15 12.5l-3.53 2.56 1.35-4.15-3.53-2.56h4.36z" />
      </svg>
    );
  }
  if (locale === "en") {
    return (
      <svg {...common}>
        <clipPath id={clipId}>
          <rect width="30" height="20" />
        </clipPath>
        <g clipPath={`url(#${CSS.escape(clipId)})`}>
          <rect width="30" height="20" fill="#012169" />
          <path d="M0 0l30 20M30 0L0 20" stroke="#fff" strokeWidth="4" />
          <path d="M0 0l30 20M30 0L0 20" stroke="#C8102E" strokeWidth="1.6" />
          <path d="M15 0v20M0 10h30" stroke="#fff" strokeWidth="6" />
          <path d="M15 0v20M0 10h30" stroke="#C8102E" strokeWidth="3.4" />
        </g>
      </svg>
    );
  }
  if (locale === "zh-Hans") {
    return (
      <svg {...common}>
        <rect width="30" height="20" fill="#EE1C25" />
        <path fill="#FFFF00" d="M5 2.2l1.06 3.26h3.43l-2.77 2.02 1.06 3.26L5 8.72l-2.78 2.02 1.06-3.26L.5 5.46h3.43z" />
        <circle cx="10.5" cy="2.2" r=".75" fill="#FFFF00" />
        <circle cx="12.3" cy="4.3" r=".75" fill="#FFFF00" />
        <circle cx="12.3" cy="7.1" r=".75" fill="#FFFF00" />
        <circle cx="10.5" cy="9.1" r=".75" fill="#FFFF00" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect width="30" height="20" fill="#FE0000" />
      <rect width="15" height="10" fill="#000095" />
      <circle cx="7.5" cy="5" r="2.6" fill="#fff" />
      <circle cx="7.5" cy="5" r="1.7" fill="#000095" />
      <circle cx="7.5" cy="5" r="1.35" fill="#fff" />
    </svg>
  );
}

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
        <Flag locale={current} />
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
          className={`absolute ${align === "left" ? "left-0" : "right-0"} top-[calc(100%+8px)] z-50 min-w-[190px] overflow-hidden rounded-2xl bg-white py-1.5 shadow-[0_12px_40px_rgba(16,31,107,0.18)] dark:bg-night-surface`}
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
                <Flag locale={locale} />
                <span className="grow">{t(`language.${locale}`)}</span>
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
