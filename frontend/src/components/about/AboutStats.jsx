import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

const STATS = [
  { key: "learners", value: 10000, suffix: "+" },
  { key: "books", value: 2000, suffix: "+" },
  { key: "skills", value: 6, suffix: "Cs" },
  { key: "fields", value: 3, suffix: "" },
];

const DURATION = 1600;

function StatNumber({ value, suffix, run, locale }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!run) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrent(value);
      return undefined;
    }
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / DURATION, 1);
      setCurrent(Math.round(value * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run, value]);

  return (
    <span className="about-stat-number">
      {new Intl.NumberFormat(locale).format(current)}
      <span className="about-stat-suffix">{suffix}</span>
    </span>
  );
}

export default function AboutStats() {
  const { t, i18n } = useTranslation();
  const listRef = useRef(null);
  const [run, setRun] = useState(false);
  const locale = i18n.language === "vi" ? "vi-VN" : i18n.language === "zh-Hans" ? "zh-CN" : "en-US";

  useEffect(() => {
    const node = listRef.current;
    if (!node) return undefined;
    if (!("IntersectionObserver" in window)) {
      setRun(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRun(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-stats" aria-label={t("aboutPage.stats.label")}>
      <ul ref={listRef} className="about-stats-list">
        {STATS.map((stat, index) => (
          <li key={stat.key} className="about-stat" data-reveal style={{ "--delay": `${index * 90}ms` }}>
            <span className="sr-only">
              {new Intl.NumberFormat(locale).format(stat.value)}
              {stat.suffix} {t(`aboutPage.stats.${stat.key}`)}
            </span>
            <span aria-hidden="true">
              <StatNumber value={stat.value} suffix={stat.suffix} run={run} locale={locale} />
              <span className="about-stat-label">{t(`aboutPage.stats.${stat.key}`)}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
