import { useTranslation } from "react-i18next";

export default function SearchBox({ value, onChange, placeholder, label, className = "", autoFocus = false }) {
  const { t } = useTranslation();
  return (
    <label className={`relative block ${className}`}>
      <span className="sr-only">{label || placeholder || t("search.label")}</span>
      <svg className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy/50 dark:text-white/50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        maxLength={100}
        autoFocus={autoFocus}
        className="h-12 w-full rounded-full border-2 border-line bg-white pl-12 pr-4 text-[13px] text-navy placeholder:text-navy/40 focus:border-navy focus:outline-none dark:border-white/15 dark:bg-night-surface dark:text-white dark:placeholder:text-white/40 dark:focus:border-yellow"
      />
    </label>
  );
}
