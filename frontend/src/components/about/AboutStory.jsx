import { useTranslation } from "react-i18next";
import AboutMotto from "./AboutMotto";
import HopText from "../common/HopText";
import visionImage from "../../assets/about/vision.webp";
import missionImage from "../../assets/about/mission.webp";
import iconVision from "../../assets/about/icon-vision.svg";
import iconMission from "../../assets/about/icon-mission.svg";

export default function AboutStory() {
  const { t } = useTranslation();

  return (
    <div className="about-story">
      <section className="about-row" aria-labelledby="about-vision-title">
        <img src={visionImage} alt="" aria-hidden="true" className="about-row-image" data-reveal="left" />
        <div className="about-row-text" data-reveal="right">
          <img src={iconVision} alt="" aria-hidden="true" className="about-row-icon" />
          <h2 id="about-vision-title">
            <HopText text={t("aboutPage.vision.title")} />
          </h2>
          <p>{t("aboutPage.vision.text")}</p>
        </div>
      </section>

      <AboutMotto />

      <section className="about-row flip" aria-labelledby="about-mission-title">
        <img src={missionImage} alt="" aria-hidden="true" className="about-row-image" data-reveal="right" />
        <div className="about-row-text" data-reveal="left">
          <img src={iconMission} alt="" aria-hidden="true" className="about-row-icon" />
          <h2 id="about-mission-title">
            <HopText text={t("aboutPage.mission.title")} />
          </h2>
          <p>{t("aboutPage.mission.text")}</p>
        </div>
      </section>
    </div>
  );
}
