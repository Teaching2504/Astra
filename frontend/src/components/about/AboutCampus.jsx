import { useTranslation } from "react-i18next";
import HopText from "../common/HopText";
import teamPhoto from "../../assets/about/team-photo.webp";
import smartClass from "../../assets/about/smart-class.webp";
import physical from "../../assets/about/physical.webp";
import reading from "../../assets/about/reading.webp";

const FACILITIES = [
  { key: "smart", image: smartClass },
  { key: "physical", image: physical },
  { key: "reading", image: reading },
];

export default function AboutCampus() {
  const { t } = useTranslation();

  return (
    <section className="about-campus" aria-label={t("aboutPage.campus.eyebrow")}>
      <div className="about-container">
        <figure className="about-campus-photo" data-reveal="zoom">
          <img src={teamPhoto} alt={t("aboutPage.photoAlt")} />
        </figure>
        <p className="about-campus-lead" data-reveal>
          {t("aboutPage.mission.more")}
        </p>

        <div className="about-facilities">
          {FACILITIES.map((item, index) => (
            <article key={item.key} className={`about-facility ${index % 2 ? "flip" : ""}`}>
              <img src={item.image} alt={t(`aboutPage.campus.${item.key}.alt`)} loading="lazy" className="about-facility-shot" data-reveal={index % 2 ? "right" : "left"} />
              <div className="about-facility-text" data-reveal={index % 2 ? "left" : "right"}>
                <h3>
                  <HopText text={t(`aboutPage.campus.${item.key}.title`)} />
                </h3>
                <p>{t(`aboutPage.campus.${item.key}.text`)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
