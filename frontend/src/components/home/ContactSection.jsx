import { useTranslation } from "react-i18next";
import SectionHead from "./SectionHead";
import LeadForm from "../lead/LeadForm";
import { telHref, useSettings } from "../../contexts/SettingsContext";

export default function ContactSection() {
  const { t } = useTranslation();
  const settings = useSettings();

  return (
    <section className="py-24" id="lien-he">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-6 lg:grid-cols-2 lg:items-start">
        <div>
          <SectionHead title={t("home.contactTitle")} text={t("home.contactText")} />
          <ul className="grid gap-4 text-[13px]">
            {settings.address && (
              <li>
                <b className="block text-navy dark:text-white">{t("home.address")}</b>
                {settings.address}
              </li>
            )}
            {settings.hotline && (
              <li>
                <b className="block text-navy dark:text-white">Hotline</b>
                <a href={telHref(settings.hotline)} className="font-semibold text-navy hover:underline dark:text-yellow">
                  {settings.hotline}
                </a>
              </li>
            )}
            {settings.email && (
              <li>
                <b className="block text-navy dark:text-white">Email</b>
                <a href={`mailto:${settings.email}`} className="text-navy hover:underline dark:text-yellow">
                  {settings.email}
                </a>
              </li>
            )}
          </ul>
          {settings.map_url && (
            <a href={settings.map_url} target="_blank" rel="noreferrer" className="btn line sm mt-6">
              {t("footer.map")}
            </a>
          )}
        </div>
        <div className="rounded-3xl bg-white p-7 shadow-[0_10px_40px_rgba(16,31,107,0.1)] sm:p-8 dark:bg-night-surface">
          <h3 className="mb-1 text-lg font-bold">{t("lead.title")}</h3>
          <p className="mb-5 text-[12.5px]">{t("lead.text")}</p>
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
