import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { useLeadModal } from "../../contexts/LeadModalContext";
import planet from "../../assets/about/planet.webp";
import FacebookPage from "../common/FacebookPage";

export default function AboutCta() {
  const { t } = useTranslation();
  const openLead = useLeadModal();

  return (
    <section className="about-section" aria-labelledby="about-cta-title">
      <div className="about-container">
        <div className="about-cta" data-reveal="zoom">
          <img src={planet} alt="" aria-hidden="true" className="about-cta-planet" />
          <p className="about-cta-lead">{t("aboutPage.cta.lead")}</p>
          <h2 id="about-cta-title" className="about-cta-title letter-hop" aria-label="ASTRA">
            {"ASTRA".split("").map((letter, index) => (
              <span key={index} aria-hidden="true">
                {letter}
              </span>
            ))}
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" className="btn" onClick={() => openLead()}>
              {t("aboutPage.cta.consult")}
            </button>
            <Link to="/khoa-hoc" className="btn line about-cta-ghost">
              {t("aboutPage.cta.courses")}
            </Link>
          </div>
        </div>
        <FacebookPage className="about-fb" />
      </div>
    </section>
  );
}
