import { useTranslation } from "react-i18next";
import moonAstronaut from "../../assets/about/moon-astronaut.webp";
import planet from "../../assets/about/planet.webp";

export default function AboutHero() {
  const { t } = useTranslation();

  return (
    <section className="about-hero" aria-labelledby="about-title">
      <img src={moonAstronaut} alt="" aria-hidden="true" className="about-hero-moon about-parallax" style={{ "--speed": -0.08 }} />
      <img src={planet} alt="" aria-hidden="true" className="about-hero-planet about-parallax" style={{ "--speed": -0.14 }} />

      <div className="about-hero-text">
        <h1 id="about-title" data-reveal>
          <span className="about-hero-welcome">{t("aboutPage.welcome")}</span>
          <span className="about-hero-title">
            {"ASTRA".split("").map((letter, index) => (
              <span key={index} style={{ "--i": index }}>
                {letter}
              </span>
            ))}
          </span>
        </h1>
        <p className="about-hero-subtitle" data-reveal style={{ "--delay": "150ms" }}>
          {t("aboutPage.subtitle")}
        </p>
        <p className="about-hero-intro" data-reveal style={{ "--delay": "250ms" }}>
          {t("aboutPage.intro")}
        </p>
        <p className="about-sign" data-reveal style={{ "--delay": "350ms" }}>
          {t("aboutPage.sign")}
        </p>
      </div>
    </section>
  );
}
