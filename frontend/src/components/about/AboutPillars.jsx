import { useTranslation } from "react-i18next";
import visionImage from "../../assets/about/vision.webp";
import missionImage from "../../assets/about/mission.webp";
import iconVision from "../../assets/about/icon-vision.svg";
import iconMission from "../../assets/about/icon-mission.svg";

const PILLARS = [
  { key: "vision", icon: iconVision, image: visionImage, tone: "bg-sky", reveal: "left" },
  { key: "mission", icon: iconMission, image: missionImage, tone: "bg-rose", reveal: "right" },
];

export default function AboutPillars() {
  const { t } = useTranslation();

  return (
    <section className="about-section" aria-label={`${t("aboutPage.vision.title")} · ${t("aboutPage.mission.title")}`}>
      <div className="about-container grid gap-6 lg:grid-cols-2">
        {PILLARS.map((pillar) => (
          <article key={pillar.key} className={`about-pillar ${pillar.tone}`} data-reveal={pillar.reveal}>
            <div className="about-pillar-text">
              <img src={pillar.icon} alt="" aria-hidden="true" className="h-14 w-14" />
              <h2>{t(`aboutPage.${pillar.key}.title`)}</h2>
              <p>{t(`aboutPage.${pillar.key}.text`)}</p>
              {pillar.key === "mission" && <p>{t("aboutPage.mission.more")}</p>}
            </div>
            <img src={pillar.image} alt="" aria-hidden="true" className="cutout" />
          </article>
        ))}
      </div>
    </section>
  );
}
