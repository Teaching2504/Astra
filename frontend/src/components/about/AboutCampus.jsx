import { useTranslation } from "react-i18next";
import smartClass from "../../assets/about/smart-class.webp";
import physical from "../../assets/about/physical.webp";
import reading from "../../assets/about/reading.webp";

const FACILITIES = [
  { key: "smart", image: smartClass, tone: "bg-sky" },
  { key: "physical", image: physical, tone: "bg-mint" },
  { key: "reading", image: reading, tone: "bg-lemon" },
];

export default function AboutCampus() {
  const { t } = useTranslation();

  return (
    <section className="about-section" aria-labelledby="about-campus-title">
      <div className="about-container">
        <header className="about-heading" data-reveal>
          <p className="about-eyebrow">{t("aboutPage.campus.eyebrow")}</p>
          <h2 id="about-campus-title">{t("aboutPage.campus.title")}</h2>
        </header>

        <div className="grid gap-20">
          {FACILITIES.map((item, index) => (
            <article key={item.key} className={`about-facility ${index % 2 ? "flip" : ""}`}>
              <div className="about-facility-text" data-reveal={index % 2 ? "right" : "left"}>
                <span className="num">0{index + 1}</span>
                <h3>{t(`aboutPage.campus.${item.key}.title`)}</h3>
                <p>{t(`aboutPage.campus.${item.key}.text`)}</p>
              </div>
              <div className="about-facility-shot" data-reveal="zoom" style={{ "--delay": "150ms" }}>
                <span className={`bg ${item.tone}`} aria-hidden="true" />
                <img src={item.image} alt={t(`aboutPage.campus.${item.key}.alt`)} loading="lazy" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
