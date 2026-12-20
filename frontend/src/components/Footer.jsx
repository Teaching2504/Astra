import { useTranslation } from "react-i18next";
import Logo from "./Logo";
import { telHref, useSettings } from "../contexts/SettingsContext";

const SOCIALS = [
  { key: "facebook_url", label: "Facebook" },
  { key: "youtube_url", label: "YouTube" },
  { key: "zalo_url", label: "Zalo" },
];

export default function Footer() {
  const { t } = useTranslation();
  const settings = useSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 bg-navy text-white dark:bg-[#08103a]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="inline-block rounded-2xl bg-white px-4 py-3">
            <Logo className="h-10" light />
          </div>
          {settings.center_name && <p className="mt-5 font-display text-lg font-bold">{settings.center_name}</p>}
          {settings.company_name && <p className="mt-1 text-sm text-white/70">{settings.company_name}</p>}
          {settings.tax_code && (
            <p className="mt-1 text-sm text-white/70">
              {t("footer.taxCode")}: {settings.tax_code}
            </p>
          )}
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-yellow">{t("footer.contact")}</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/85">
            {settings.address && (
              <li>
                {settings.address}
                {settings.map_url && (
                  <a href={settings.map_url} target="_blank" rel="noreferrer" className="ml-2 font-semibold text-yellow hover:underline">
                    {t("footer.map")}
                  </a>
                )}
              </li>
            )}
            {settings.hotline && (
              <li>
                Hotline:{" "}
                <a href={telHref(settings.hotline)} className="font-semibold hover:text-yellow">
                  {settings.hotline}
                </a>
              </li>
            )}
            {settings.email && (
              <li>
                Email:{" "}
                <a href={`mailto:${settings.email}`} className="font-semibold hover:text-yellow">
                  {settings.email}
                </a>
              </li>
            )}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-yellow">{t("footer.follow")}</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {SOCIALS.filter((item) => settings[item.key]).map((item) => (
              <li key={item.key}>
                <a
                  href={settings[item.key]}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex rounded-full border border-white/20 px-4 py-2 text-sm font-semibold transition hover:border-yellow hover:text-yellow"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/60">
        © {year} {settings.center_name || "ASTRA"}. {t("footer.rights")}
      </div>
    </footer>
  );
}
