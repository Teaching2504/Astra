import { useTranslation } from "react-i18next";
import banner from "../assets/contact/banner.webp";
import LeadForm from "../components/lead/LeadForm";
import { displayHotline, telHref, useSettings } from "../contexts/SettingsContext";
import useDocumentTitle from "../hooks/useDocumentTitle";

const MAP_POINT = "10.9447461,106.830725";
const MAP_LANGS = { vi: "vi", en: "en", "zh-Hans": "zh-CN", "zh-Hant": "zh-TW" };

export default function Contact() {
  const { t, i18n } = useTranslation();
  const settings = useSettings();
  const mapParams = new URLSearchParams({ q: MAP_POINT, z: "17", hl: MAP_LANGS[i18n.language] || "vi", output: "embed" });

  useDocumentTitle(t("nav.contact"));

  return (
    <div className="contact-page">
      <section className="course-hero" style={{ backgroundImage: `url("${banner}")` }}>
        <div className="course-hero-inner">
          <h1 className="course-hero-title">{t("nav.contact")}</h1>
        </div>
      </section>

      <div className="contact-grid">
        <section className="contact-info">
          <h2>
            {t("contact.center")} <strong>ASTRA</strong>
          </h2>
          <ul>
            {settings.address && (
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                </svg>
                {settings.map_url ? (
                  <a href={settings.map_url} target="_blank" rel="noreferrer">
                    {settings.address}
                  </a>
                ) : (
                  <span>{settings.address}</span>
                )}
              </li>
            )}
            {settings.hotline && (
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.2 3.5 9.6 3l1.6 4.4-2 1.4a11 11 0 0 0 6 6l1.4-2 4.4 1.6-.5 2.4A2.5 2.5 0 0 1 18 19C10.3 19 5 13.7 5 6a2.5 2.5 0 0 1 2.2-2.5z" />
                </svg>
                <a href={telHref(settings.hotline)} className="contact-phone">
                  {displayHotline(settings.hotline)}
                </a>
              </li>
            )}
            {settings.email && (
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v.4l-9 5.6-9-5.6zm0 2.8 9 5.6 9-5.6v8.2a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z" />
                </svg>
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </li>
            )}
          </ul>
        </section>

        <section className="contact-card">
          <h2>{t("contact.formTitle")}</h2>
          <LeadForm compact />
        </section>
      </div>

      <div className="contact-map">
        <iframe title={t("contact.map")} src={`https://maps.google.com/maps?${mapParams}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
    </div>
  );
}
