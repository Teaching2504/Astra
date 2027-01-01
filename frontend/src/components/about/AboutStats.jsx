import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import HopText from "../common/HopText";
import useReveal from "../../hooks/useReveal";
import { intlLocale } from "../../utils/format";

const OPENED_ON = new Date(2022, 2, 1);

const yearsSince = (date) => {
  const today = new Date();
  const passedAnniversary =
    today.getMonth() > date.getMonth() || (today.getMonth() === date.getMonth() && today.getDate() >= date.getDate());
  return today.getFullYear() - date.getFullYear() - (passedAnniversary ? 0 : 1);
};

const STATS = [
  { key: "years", value: yearsSince(OPENED_ON), suffix: "+" },
  { key: "learners", value: 10000, suffix: "+" },
  { key: "books", value: 2000, suffix: "+" },
  { key: "skills", value: 6, suffix: "Cs" },
];

const DURATION = 1600;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function StatNumber({ value, suffix, round, locale }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (round === 0) return undefined;
    if (reducedMotion()) {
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
  }, [round, value]);

  return (
    <span className="about-stat-number">
      {new Intl.NumberFormat(locale).format(current)}
      <span className="about-stat-suffix">{suffix}</span>
    </span>
  );
}

function StatCard({ stat, index, round, locale, label }) {
  const [hoverRound, setHoverRound] = useState(0);

  return (
    <li
      className="about-stat"
      data-reveal
      style={{ "--delay": `${index * 90}ms` }}
      onMouseEnter={() => setHoverRound((value) => value + 1)}
    >
      <span className="sr-only">
        {new Intl.NumberFormat(locale).format(stat.value)}
        {stat.suffix} {label}
      </span>
      <span aria-hidden="true">
        <StatNumber value={stat.value} suffix={stat.suffix} round={round + hoverRound} locale={locale} />
        <span className="about-stat-label">{label}</span>
      </span>
    </li>
  );
}

export default function AboutStats() {
  const { t, i18n } = useTranslation();
  const sectionRef = useRef(null);
  const listRef = useRef(null);
  const [round, setRound] = useState(0);
  const locale = intlLocale(i18n.language);

  useReveal(sectionRef);

  useEffect(() => {
    const node = listRef.current;
    if (!node) return undefined;
    if (!("IntersectionObserver" in window)) {
      setRound(1);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setRound((value) => value + 1);
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="about-stats" aria-labelledby="about-stats-title">
      <h2 id="about-stats-title" className="about-stats-title" data-reveal>
        <HopText text={t("aboutPage.stats.title")} />
      </h2>
      <ul ref={listRef} className="about-stats-list">
        {STATS.map((stat, index) => (
          <StatCard
            key={stat.key}
            stat={stat}
            index={index}
            round={round}
            locale={locale}
            label={t(`aboutPage.stats.${stat.key}`)}
          />
        ))}
      </ul>
    </section>
  );
}
