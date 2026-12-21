import { useCallback, useRef } from "react";
import { useTranslation } from "react-i18next";
import useScrollProgress from "../../hooks/useScrollProgress";
import { telHref, useSettings } from "../../contexts/SettingsContext";
import { useLeadModal } from "../../contexts/LeadModalContext";
import buildingDay from "../../assets/about/astra-building.webp";
import buildingNight from "../../assets/about/astra-building-night.webp";

const STEPS = ["day", "dusk", "night"];

const STARS = Array.from({ length: 36 }, (_, index) => ({
  left: (index * 37) % 100,
  top: (index * 53) % 42,
  size: 1 + (index % 3),
  delay: (index % 7) * 0.4,
}));

const range = (value, start, end) => Math.min(1, Math.max(0, (value - start) / (end - start)));

export default function AstraScene() {
  const { t } = useTranslation();
  const settings = useSettings();
  const openLead = useLeadModal();
  const sceneRef = useRef(null);

  const onProgress = useCallback((progress) => {
    const scene = sceneRef.current;
    if (!scene) return;
    const dusk = range(progress, 0.15, 0.4) * (1 - range(progress, 0.5, 0.7));
    const night = range(progress, 0.35, 0.7);
    scene.style.setProperty("--p", progress.toFixed(4));
    scene.style.setProperty("--dusk", dusk.toFixed(4));
    scene.style.setProperty("--night", night.toFixed(4));
    scene.style.setProperty("--finale", range(progress, 0.74, 0.9).toFixed(4));
    scene.classList.toggle("is-finale", progress > 0.78);
  }, []);

  useScrollProgress(sceneRef, onProgress);

  return (
    <section ref={sceneRef} className="astra-scene" aria-labelledby="astra-scene-title">
      <div className="astra-scene-stage">
        <div className="astra-scene-sky" aria-hidden="true">
          <span className="layer dusk" />
          <span className="layer night" />
          <div className="stars">
            {STARS.map((star, index) => (
              <i key={index} style={{ left: `${star.left}%`, top: `${star.top}%`, width: star.size, height: star.size, animationDelay: `${star.delay}s` }} />
            ))}
          </div>
        </div>

        <div className="astra-scene-art">
          <img src={buildingDay} alt={t("aboutPage.scene.alt")} className="day" />
          <img src={buildingNight} alt="" aria-hidden="true" className="night" />
          <span className="astra-scene-pin" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
            </svg>
          </span>
        </div>

        <p className="astra-scene-hint" aria-hidden="true">
          {t("aboutPage.scene.hint")} <span>↓</span>
        </p>

        <div className="astra-scene-address" aria-live="polite">
          <p className="astra-scene-eyebrow">{t("aboutPage.scene.visit")}</p>
          <h2 id="astra-scene-title">{settings.center_name || "ASTRA"}</h2>
          {settings.address && (
            <p className="astra-scene-line">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
              </svg>
              {settings.address}
            </p>
          )}
          {settings.hotline && (
            <a className="astra-scene-line" href={telHref(settings.hotline)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7.2 3.5 9.6 3l1.6 4.4-2 1.4a11 11 0 0 0 6 6l1.4-2 4.4 1.6-.5 2.4A2.5 2.5 0 0 1 18 19C10.3 19 5 13.7 5 6a2.5 2.5 0 0 1 2.2-2.5z" />
              </svg>
              {settings.hotline}
            </a>
          )}
          <div className="mt-5 flex flex-wrap gap-3">
            {settings.map_url && (
              <a href={settings.map_url} target="_blank" rel="noreferrer" className="btn">
                {t("aboutPage.scene.directions")}
              </a>
            )}
            <button type="button" className="btn line astra-scene-ghost" onClick={() => openLead()}>
              {t("aboutPage.scene.book")}
            </button>
          </div>
        </div>
      </div>

      <ol className="astra-scene-steps">
        {STEPS.map((step) => (
          <li key={step} className="astra-scene-step">
            <div className="astra-scene-card">
              <h3>{t(`aboutPage.scene.${step}.title`)}</h3>
              <p>{t(`aboutPage.scene.${step}.text`)}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
