import { useTranslation } from "react-i18next";

export function Spinner() {
  const { t } = useTranslation();
  return (
    <div className="flex items-center justify-center gap-3 py-16 text-navy/70 dark:text-white/70" role="status">
      <span className="h-6 w-6 animate-spin rounded-full border-[3px] border-yellow border-t-transparent" aria-hidden="true" />
      {t("common.loading")}
    </div>
  );
}

export function ErrorMessage({ message, onRetry }) {
  const { t } = useTranslation();
  return (
    <div className="rounded-2xl border border-rose bg-rose/40 px-6 py-8 text-center dark:border-rose/30 dark:bg-rose/10" role="alert">
      <p>{message || t("common.error")}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="mt-4 rounded-full bg-navy px-5 py-2 text-sm font-semibold text-white dark:bg-yellow dark:text-navy">
          {t("common.retry")}
        </button>
      )}
    </div>
  );
}
