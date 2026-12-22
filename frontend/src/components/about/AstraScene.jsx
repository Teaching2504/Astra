import { useCallback, useRef, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import LearningGallery from "./LearningGallery";
import AstraBuilding from "./AstraBuilding";
import useScrollProgress from "../../hooks/useScrollProgress";
import { telHref, useSettings } from "../../contexts/SettingsContext";
import { useLeadModal } from "../../contexts/LeadModalContext";

const STEPS = ["morning", "noon", "dusk", "night"];

const STARS = Array.from({ length: 48 }, (_, index) => ({
  left: (index * 37 + 11) % 100,
  top: (index * 53 + 7) % 48,
  size: 1 + (index % 3),
  delay: (index % 9) * 0.35,
}));

const METEORS = [
  { left: 18, top: 6, delay: 1.5, duration: 9 },
  { left: 52, top: 2, delay: 5.5, duration: 13 },
  { left: 78, top: 10, delay: 9, duration: 11 },
];

const CLOUDS = [
  { top: 12, size: 190, duration: 70, delay: -10 },
  { top: 24, size: 130, duration: 90, delay: -50 },
  { top: 6, size: 110, duration: 110, delay: -80 },
  { top: 32, size: 160, duration: 80, delay: -30 },
];

const range = (value, start, end) => Math.min(1, Math.max(0, (value - start) / (end - start)));

function Cloud({ size }) {
  return (
    <svg viewBox="0 0 120 60" width={size} aria-hidden="true">
      <path d="M22 52a16 16 0 0 1 2-32 22 22 0 0 1 40-8 18 18 0 0 1 32 10 15 15 0 0 1 2 30z" />
    </svg>
  );
}

export default function AstraScene() {
  const { t } = useTranslation();
  const settings = useSettings();
  const openLead = useLeadModal();
  const sceneRef = useRef(null);
  const [galleryOpen, setGalleryOpen] = useState(false);

  const onProgress = useCallback((progress) => {
    const scene = sceneRef.current;
    if (!scene) return;
    const sunPath = range(progress, 0, 0.6);
    const moonPath = range(progress, 0.56, 0.86);
    const noon = range(progress, 0.1, 0.26);
    const dusk = range(progress, 0.34, 0.5);
    const night = range(progress, 0.54, 0.68);
    const busIn = range(progress, 0.3, 0.44);
    const values = {
      "--p": progress,
      "--noon": noon,
      "--dusk": dusk,
      "--night": night,
      "--warm": dusk * (1 - night),
      "--lights": range(progress, 0.5, 0.64),
      "--sun-x": 8 + 74 * sunPath,
      "--sun-y": 64 - 50 * Math.sin(Math.PI * sunPath),
      "--sun-o": 1 - range(progress, 0.52, 0.6),
      "--sun-red": Math.max(1 - noon, dusk),
      "--moon-x": 14 + 10 * moonPath,
      "--moon-y": 62 - 46 * Math.sin((Math.PI / 2) * moonPath),
      "--finale": range(progress, 0.8, 0.92),
      "--bus-in": busIn,
      "--bus": busIn * (1 - range(progress, 0.56, 0.64)),
    };
    Object.entries(values).forEach(([key, value]) => scene.style.setProperty(key, value.toFixed(4)));
    scene.classList.toggle("is-finale", progress > 0.82);
  }, []);

  useScrollProgress(sceneRef, onProgress);

  return (
    <section ref={sceneRef} className="astra-scene" aria-labelledby="astra-scene-title">
      <div className="astra-scene-stage">
        <div className="astra-scene-sky" aria-hidden="true">
          <span className="layer morning" />
          <span className="layer noon" />
          <span className="layer dusk" />
          <span className="layer night" />

          <div className="stars">
            {STARS.map((star, index) => (
              <i key={index} style={{ left: `${star.left}%`, top: `${star.top}%`, width: star.size, height: star.size, animationDelay: `${star.delay}s` }} />
            ))}
            {METEORS.map((meteor, index) => (
              <b key={index} className="meteor" style={{ left: `${meteor.left}%`, top: `${meteor.top}%`, animationDelay: `${meteor.delay}s`, animationDuration: `${meteor.duration}s` }} />
            ))}
          </div>

          <span className="sun">
            <span className="rays" />
            <span className="disc" />
          </span>

          <span className="moon">
            <span className="crater c1" />
            <span className="crater c2" />
            <span className="crater c3" />
          </span>

          <div className="clouds">
            {CLOUDS.map((cloud, index) => (
              <span key={index} className="cloud" style={{ "--i": index, top: `${cloud.top}%`, animationDuration: `${cloud.duration}s`, animationDelay: `${cloud.delay}s` }}>
                <Cloud size={cloud.size} />
              </span>
            ))}
          </div>
        </div>

        <div className="astra-scene-art">
          <AstraBuilding title={t("aboutPage.scene.alt")} />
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
              <p>
                <Trans
                  i18nKey={`aboutPage.scene.${step}.text`}
                  components={{
                    open: <button type="button" className="astra-scene-open" onClick={() => setGalleryOpen(true)} title={t("aboutPage.scene.gallery.open")} />,
                  }}
                />
              </p>
            </div>
          </li>
        ))}
      </ol>

      <LearningGallery open={galleryOpen} onClose={() => setGalleryOpen(false)} />
    </section>
  );
}
