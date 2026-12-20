import { useTranslation } from "react-i18next";
import { LOCALES } from "../utils/format";

export default function LanguageSwitcher({ className = "" }) {
  const { t, i18n } = useTranslation();

  return (
    <label className={`relative items-center ${className || "inline-flex"}`}>
      <span className="sr-only">{t("language.label")}</span>
      <svg className="pointer-events-none absolute left-3 h-4 w-4 text-navy dark:text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </svg>
      <select
        value={i18n.language}
        onChange={(event) => i18n.changeLanguage(event.target.value)}
        className="h-10 cursor-pointer appearance-none rounded-full border-2 border-navy bg-white py-0 pl-9 pr-4 text-[12px] font-semibold text-navy dark:border-white/40 dark:bg-night-surface dark:text-white"
      >
        {LOCALES.map((locale) => (
          <option key={locale} value={locale}>
            {t(`language.${locale}`)}
          </option>
        ))}
      </select>
    </label>
  );
}
