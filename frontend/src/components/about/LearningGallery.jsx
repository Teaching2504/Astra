import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

const PHOTOS = Object.values(import.meta.glob("../../assets/about/learning/*.webp", { eager: true, import: "default" }));

export default function LearningGallery({ open, onClose }) {
  const { t } = useTranslation();
  const dialog = useRef(null);
  const [view, setView] = useState({ index: 0, prev: null, dir: 1 });
  const total = PHOTOS.length;
  const { index, prev, dir } = view;

  const show = useCallback((next, direction) => {
    setView((current) => {
      if (next === current.index) return current;
      return { index: next, prev: current.index, dir: direction ?? (next > current.index ? 1 : -1) };
    });
  }, []);

  const go = useCallback((step) => show((index + step + total) % total, step), [index, total, show]);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) {
      setView({ index: 0, prev: null, dir: 1 });
      element.showModal();
    }
    if (!open && element.open) element.close();
  }, [open]);

  const onKeyDown = (event) => {
    if (event.key === "ArrowRight") go(1);
    if (event.key === "ArrowLeft") go(-1);
  };

  return (
    <dialog
      ref={dialog}
      className="learning-gallery"
      aria-label={t("aboutPage.scene.gallery.title")}
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(event) => event.target === dialog.current && onClose()}
    >
      {open && (
        <div className="learning-gallery-body">
          <header className="learning-gallery-head">
            <h2>{t("aboutPage.scene.gallery.title")}</h2>
            <span aria-live="polite">{t("aboutPage.scene.gallery.count", { n: index + 1, total })}</span>
            <button type="button" className="learning-gallery-close" onClick={onClose} aria-label={t("aboutPage.scene.gallery.close")}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </header>

          <div className="learning-gallery-stage" style={{ "--dir": dir }}>
            {prev !== null && <img key={`out-${prev}-${index}`} src={PHOTOS[prev]} alt="" aria-hidden="true" className="learning-photo is-leaving" />}
            <img key={`in-${index}`} src={PHOTOS[index]} alt={t("aboutPage.scene.gallery.alt", { n: index + 1 })} className="learning-photo is-entering" />
            <button type="button" className="learning-gallery-nav prev" onClick={() => go(-1)} aria-label={t("aboutPage.scene.gallery.prev")}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 4 7 12l8 8" />
              </svg>
            </button>
            <button type="button" className="learning-gallery-nav next" onClick={() => go(1)} aria-label={t("aboutPage.scene.gallery.next")}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 4l8 8-8 8" />
              </svg>
            </button>
          </div>

          <ul className="learning-gallery-thumbs">
            {PHOTOS.map((photo, photoIndex) => (
              <li key={photo}>
                <button
                  type="button"
                  className={photoIndex === index ? "is-active" : undefined}
                  aria-current={photoIndex === index}
                  aria-label={t("aboutPage.scene.gallery.alt", { n: photoIndex + 1 })}
                  onMouseEnter={() => show(photoIndex)}
                  onFocus={() => show(photoIndex)}
                  onClick={() => show(photoIndex)}
                >
                  <img src={photo} alt="" loading="lazy" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </dialog>
  );
}
