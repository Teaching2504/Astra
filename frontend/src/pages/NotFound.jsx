import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function NotFound() {
  const { t } = useTranslation();
  useDocumentTitle(t("notFound.title"));

  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="font-display text-8xl font-extrabold text-yellow">404</p>
      <h1 className="mt-4 text-3xl font-bold">{t("notFound.title")}</h1>
      <p className="mt-3 text-navy/70 dark:text-white/70">{t("notFound.text")}</p>
      <Link to="/" className="mt-8 inline-block rounded-full bg-navy px-7 py-3 font-bold text-white dark:bg-yellow dark:text-navy">
        {t("notFound.home")}
      </Link>
    </div>
  );
}
