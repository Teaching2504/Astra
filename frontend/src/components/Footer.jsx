import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import Logo from "./Logo";
import { telHref, useSettings } from "../contexts/SettingsContext";

const SOCIALS = [
  { key: "facebook_url", label: "Facebook" },
  { key: "zalo_url", label: "Zalo" },
  { key: "youtube_url", label: "YouTube" },
];

export default function Footer() {
  const { t } = useTranslation();
  const settings = useSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy py-12 text-[12.5px] text-[#dfe4ff] dark:bg-[#08103a]">
      <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border-[46px] border-yellow/15" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1280px] gap-10 px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="mb-4 inline-block rounded-full border-[3px] border-[#296dc7] bg-white px-4 py-1">
            <Logo className="h-12" light />
          </div>
          {settings.company_name && (
            <p className="m-0">
              {settings.company_name}
              {settings.tax_code && ` · ${t("footer.taxCode")}: ${settings.tax_code}`}
            </p>
          )}
          {settings.address && <p className="m-0 mt-1">{settings.address}</p>}
        </div>

        <div>
          <h2 className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] !text-yellow">{t("footer.contact")}</h2>
          <ul className="space-y-2">
            {settings.hotline && (
              <li>
                Hotline:{" "}
                <a href={telHref(settings.hotline)} className="font-semibold text-white hover:text-yellow">
                  {settings.hotline}
                </a>
              </li>
            )}
            {settings.email && (
              <li>
                Email:{" "}
                <a href={`mailto:${settings.email}`} className="font-semibold text-white hover:text-yellow">
                  {settings.email}
                </a>
              </li>
            )}
            {settings.map_url && (
              <li>
                <a href={settings.map_url} target="_blank" rel="noreferrer" className="font-semibold text-white hover:text-yellow">
                  {t("footer.map")} →
                </a>
              </li>
            )}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] !text-yellow">{t("footer.links")}</h2>
          <ul className="space-y-2">
            <li>
              <Link to="/khoa-hoc" className="text-white hover:text-yellow">
                {t("nav.courses")}
              </Link>
            </li>
            <li>
              <Link to="/hoat-dong" className="text-white hover:text-yellow">
                {t("nav.activities")}
              </Link>
            </li>
            <li>
              <Link to="/tuyen-dung" className="text-white hover:text-yellow">
                {t("nav.careers")}
              </Link>
            </li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-4">
            {SOCIALS.filter((item) => settings[item.key]).map((item) => (
              <a key={item.key} href={settings[item.key]} target="_blank" rel="noreferrer" className="font-semibold text-white underline-offset-4 hover:text-yellow hover:underline">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <p className="relative mx-auto mt-10 max-w-[1280px] px-6 text-[11px] text-white/60">
        © {year} {settings.center_name || "ASTRA"}. {t("footer.rights")}
      </p>
    </footer>
  );
}
