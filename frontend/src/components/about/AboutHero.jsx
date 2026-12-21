import { useTranslation } from "react-i18next";
import CountUp from "./CountUp";
import teamPhoto from "../../assets/about/team-photo.webp";
import moonAstronaut from "../../assets/about/moon-astronaut.webp";
import planet from "../../assets/about/planet.webp";

const STATS = ["books", "screen", "field"];

export default function AboutHero() {
  const { t } = useTranslation();

  return (
    <section className="about-hero" aria-labelledby="about-title">
      <img src={planet} alt="" aria-hidden="true" className="about-float about-parallax left-[3%] top-[58%] w-24 lg:w-36" style={{ "--speed": -0.12 }} />

      <div className="about-container grid items-center gap-12 py-16 lg:grid-cols-[1fr_1.05fr] lg:py-24">
        <div className="about-hero-text">
          <p className="about-hero-welcome" data-reveal>
            {t("aboutPage.welcome")}
          </p>
          <h1 id="about-title" className="about-hero-title" data-reveal style={{ "--delay": "120ms" }}>
            {"ASTRA".split("").map((letter, index) => (
              <span key={index} style={{ "--i": index }}>
                {letter}
              </span>
            ))}
          </h1>
          <p className="about-eyebrow mt-5" data-reveal style={{ "--delay": "240ms" }}>
            {t("aboutPage.subtitle")}
          </p>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed" data-reveal style={{ "--delay": "320ms" }}>
            {t("aboutPage.intro")}
          </p>
          <p className="about-sign" data-reveal style={{ "--delay": "400ms" }}>
            — {t("aboutPage.sign")}
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {STATS.map((key, index) => (
              <li key={key} className="about-stat" data-reveal style={{ "--delay": `${480 + index * 100}ms` }}>
                <CountUp value={t(`aboutPage.stats.${key}.value`)} />
                <span>{t(`aboutPage.stats.${key}.label`)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="about-photo" data-reveal="zoom" style={{ "--delay": "200ms" }}>
          <span className="blob" aria-hidden="true" />
          <img src={teamPhoto} alt={t("aboutPage.photoAlt")} className="pic" />
          <img src={moonAstronaut} alt="" aria-hidden="true" className="moon" />
        </div>
      </div>
    </section>
  );
}
