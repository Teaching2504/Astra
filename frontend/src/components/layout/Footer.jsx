import { useTranslation } from "react-i18next";
import logoStacked from "../../assets/astra-logo-stacked.svg";
import { telHref, useSettings } from "../../contexts/SettingsContext";

const SOCIALS = [
  {
    key: "facebook_url",
    label: "Facebook",
    icon: <path d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z" />,
  },
  {
    key: "zalo_url",
    label: "Zalo",
    icon: (
      <>
        <path d="M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-4 3v-3H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <text x="12" y="13.6" textAnchor="middle" fontFamily="sans-serif" fontWeight="800" fontSize="6">
          Zalo
        </text>
      </>
    ),
  },
  {
    key: "youtube_url",
    label: "YouTube",
    icon: <path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.6 2.6 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z" />,
  },
];

const displayHotline = (hotline) => {
  const digits = hotline.replace(/\D/g, "");
  if (digits.length !== 10 || !digits.startsWith("0")) return hotline;
  return `+84 ${digits.slice(1, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
};

export default function Footer() {
  const { t } = useTranslation();
  const settings = useSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <svg className="site-footer-arc" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 64C40 78 76 92 110 106 430 -28 1010 -28 1330 106 1364 92 1400 78 1440 64V120H0z" />
      </svg>

      <div className="site-footer-body">
        <img src={logoStacked} alt="ASTRA – Unlocks your future" className="mx-auto h-[110px] w-auto sm:h-[130px]" />

        {settings.address && (
          <p className="site-footer-address">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
            </svg>
            <span>{settings.address}</span>
          </p>
        )}

        {(settings.hotline || settings.email) && (
          <div className="site-footer-contact">
            {settings.hotline && (
              <a href={telHref(settings.hotline)}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.2 3.5 9.6 3l1.6 4.4-2 1.4a11 11 0 0 0 6 6l1.4-2 4.4 1.6-.5 2.4A2.5 2.5 0 0 1 18 19C10.3 19 5 13.7 5 6a2.5 2.5 0 0 1 2.2-2.5z" />
                </svg>
                {displayHotline(settings.hotline)}
              </a>
            )}
            {settings.email && (
              <a href={`mailto:${settings.email}`}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v.4l-9 5.6-9-5.6zm0 2.8 9 5.6 9-5.6v8.2a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z" />
                </svg>
                {settings.email}
              </a>
            )}
          </div>
        )}

        {settings.company_name && (
          <div className="site-footer-company">
            <strong>{settings.company_name}</strong>
            {settings.tax_code && (
              <p>
                {t("footer.taxCode")}: {settings.tax_code}
              </p>
            )}
            {settings.address && (
              <p>
                {t("footer.address")}: {settings.address}
              </p>
            )}
          </div>
        )}

        <div className="site-footer-bottom">
          <p>
            Copyright © {year} by Astra. {t("footer.rights")}
          </p>
          <div className="site-footer-socials">
            {SOCIALS.filter((item) => settings[item.key]).map((item) => (
              <a key={item.key} href={settings[item.key]} target="_blank" rel="noreferrer" aria-label={item.label} title={item.label}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {item.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
