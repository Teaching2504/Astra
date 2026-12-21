import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import Cosmos from "./Cosmos";
import StardustPhoto from "./StardustPhoto";
import ufoAstronaut from "../assets/astra/ufo-astronaut.svg";
import nihao from "../assets/astra/nihao.svg";
import hi from "../assets/astra/hi.svg";
import computerKid from "../assets/astra/computer-kid.webp";
import playtime from "../assets/astra/students-1.jpg";
import reading from "../assets/astra/students-2.jpg";
import teens from "../assets/astra/students-3.jpg";
import { useLeadModal } from "../contexts/LeadModalContext";

const DURATION = 6500;

const CATEGORY_SLIDES = [
  { category: "english", photo: teens, badge: hi, badgeAt: "tl", extra: "ielts" },
  { category: "chinese", photo: reading, badge: nihao, badgeAt: "tr", extra: "trial" },
  { category: "computer", photo: computerKid, badge: ufoAstronaut, badgeAt: "br", primary: "lead" },
];

const CONSTELLATION = [
  { key: "english", x: 4, y: 74, to: "/khoa-hoc?category=english" },
  { key: "ielts", x: 27, y: 30, slug: "ielts" },
  { key: "communication", x: 50, y: 62, slug: "tieng-anh-giao-tiep" },
  { key: "chinese", x: 73, y: 22, to: "/khoa-hoc?category=chinese" },
  { key: "computer", x: 96, y: 52, to: "/khoa-hoc?category=computer" },
];

function YellowPlanet() {
  return (
    <svg viewBox="0 0 240 200" aria-hidden="true">
      <defs>
        <radialGradient id="yp-glow">
          <stop offset="0.45" stopColor="#ffca00" stopOpacity="0.4" />
          <stop offset="1" stopColor="#ffca00" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="yp-body" cx="36%" cy="28%" r="80%">
          <stop offset="0" stopColor="#fff4b8" />
          <stop offset="0.3" stopColor="#ffd42a" />
          <stop offset="0.7" stopColor="#ffbe00" />
          <stop offset="1" stopColor="#d98f00" />
        </radialGradient>
        <radialGradient id="yp-shade" cx="35%" cy="30%" r="75%">
          <stop offset="0.6" stopColor="#8a4b00" stopOpacity="0" />
          <stop offset="1" stopColor="#8a4b00" stopOpacity="0.35" />
        </radialGradient>
        <radialGradient id="yp-shine">
          <stop offset="0" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="yp-ring" x1="0" x2="1">
          <stop offset="0" stopColor="#fff0a6" />
          <stop offset="0.5" stopColor="#e8b93c" />
          <stop offset="1" stopColor="#ffe58a" />
        </linearGradient>
        <clipPath id="yp-clip">
          <circle cx="120" cy="100" r="62" />
        </clipPath>
      </defs>
      <circle cx="120" cy="100" r="98" fill="url(#yp-glow)" />
      <ellipse cx="120" cy="100" rx="114" ry="28" fill="none" stroke="url(#yp-ring)" strokeWidth="9" opacity="0.75" transform="rotate(-14 120 100)" />
      <circle cx="120" cy="100" r="62" fill="url(#yp-body)" />
      <g clipPath="url(#yp-clip)" transform="rotate(-14 120 100)">
        <rect x="40" y="66" width="160" height="11" fill="#e9a400" opacity="0.35" />
        <rect x="40" y="86" width="160" height="6" fill="#fff3b0" opacity="0.4" />
        <rect x="40" y="110" width="160" height="14" fill="#e09a00" opacity="0.35" />
        <rect x="40" y="132" width="160" height="6" fill="#fff3b0" opacity="0.35" />
        <rect x="40" y="142" width="160" height="12" fill="#d48a00" opacity="0.3" />
      </g>
      <circle cx="98" cy="80" r="10" fill="#c98200" opacity="0.3" />
      <circle cx="156" cy="90" r="6" fill="#c98200" opacity="0.28" />
      <circle cx="138" cy="136" r="11" fill="#c98200" opacity="0.22" />
      <circle cx="120" cy="100" r="62" fill="url(#yp-shade)" />
      <ellipse cx="100" cy="70" rx="22" ry="14" fill="url(#yp-shine)" />
      <path d="M6 100A114 28 0 0 0 234 100" fill="none" stroke="url(#yp-ring)" strokeWidth="9" strokeLinecap="round" transform="rotate(-14 120 100)" />
    </svg>
  );
}

function BluePlanet() {
  return (
    <div className="cz-blue" aria-hidden="true">
      <span className="orbit">
        <i />
      </span>
      <svg viewBox="0 0 100 100">
        <defs>
          <radialGradient id="bp-body" cx="35%" cy="30%" r="80%">
            <stop offset="0" stopColor="#9cc8ff" />
            <stop offset="0.45" stopColor="#3f86f0" />
            <stop offset="1" stopColor="#1a4fb8" />
          </radialGradient>
          <clipPath id="bp-clip">
            <circle cx="50" cy="50" r="38" />
          </clipPath>
        </defs>
        <circle cx="50" cy="50" r="46" fill="#3f86f0" opacity="0.18" />
        <circle cx="50" cy="50" r="38" fill="url(#bp-body)" />
        <g clipPath="url(#bp-clip)" fill="none" stroke="#cfe3ff" strokeLinecap="round" opacity="0.7" transform="rotate(-14 50 50)">
          <path d="M8 38c14 4 28-4 42 0s28 4 42 0" strokeWidth="4" />
          <path d="M8 56c14 4 28-4 42 0s28 4 42 0" strokeWidth="3" />
          <path d="M8 70c14 3 28-3 42 0s28 3 42 0" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function PeachPlanet() {
  return (
    <svg className="cz-peach" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="pp-body" cx="38%" cy="30%" r="80%">
          <stop offset="0" stopColor="#ffd9bf" />
          <stop offset="0.5" stopColor="#f0a77c" />
          <stop offset="1" stopColor="#c8643e" />
        </radialGradient>
        <clipPath id="pp-clip">
          <circle cx="50" cy="50" r="44" />
        </clipPath>
      </defs>
      <circle cx="50" cy="50" r="44" fill="url(#pp-body)" />
      <g clipPath="url(#pp-clip)" transform="rotate(-10 50 50)">
        <rect x="0" y="30" width="100" height="7" fill="#fff1e6" opacity="0.35" />
        <rect x="0" y="44" width="100" height="10" fill="#b85a36" opacity="0.3" />
        <rect x="0" y="62" width="100" height="6" fill="#fff1e6" opacity="0.3" />
        <rect x="0" y="74" width="100" height="9" fill="#a94f2f" opacity="0.25" />
      </g>
      <circle cx="34" cy="40" r="6" fill="#a94f2f" opacity="0.25" />
      <circle cx="62" cy="70" r="9" fill="#a94f2f" opacity="0.2" />
    </svg>
  );
}

function SparkleGroup() {
  return (
    <div className="cz-const" aria-hidden="true">
      <svg viewBox="0 0 200 140">
        <path d="M30 136 56 118 104 36 146 40" />
        <circle cx="30" cy="136" r="2.5" />
        <circle cx="56" cy="118" r="2" />
        <circle cx="146" cy="40" r="2.5" />
      </svg>
      <i style={{ left: "52%", top: "26%", "--s": "26px" }} />
      <i style={{ left: "72%", top: "28%", "--s": "34px", animationDelay: "-1.2s" }} />
      <i style={{ left: "28%", top: "84%", "--s": "16px", animationDelay: "-0.6s" }} />
      <i style={{ left: "78%", top: "112%", "--s": "22px", animationDelay: "-2s" }} />
    </div>
  );
}

function CourseConstellation({ courses }) {
  const { t } = useTranslation();
  const points = CONSTELLATION.map((point) => {
    const course = point.slug && courses.find((item) => item.slug === point.slug);
    return { ...point, to: course ? `/khoa-hoc/${course.slug}` : point.to || "/khoa-hoc" };
  });

  return (
    <nav className="cz-astra" aria-label={t("banner.constellation")}>
      <p>{t("banner.constellation")}</p>
      <div className="field">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polyline points={points.map((point) => `${point.x},${point.y}`).join(" ")} />
        </svg>
        {points.map((point, order) => (
          <Link key={point.key} to={point.to} className={point.y < 45 ? "up" : ""} style={{ left: `${point.x}%`, top: `${point.y}%`, "--d": `${order * 0.4}s` }}>
            <i aria-hidden="true" />
            <span>{t(`banner.stars.${point.key}`)}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}

function PlanetInfo({ courses, onClose }) {
  const { t } = useTranslation();
  const ref = useRef(null);
  const newest = courses[0];

  useEffect(() => {
    ref.current?.querySelector("button")?.focus();
    const onKey = (event) => event.key === "Escape" && onClose();
    const onDown = (event) => {
      if (!ref.current?.contains(event.target) && !event.target.closest(".yplanet")) onClose();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [onClose]);

  return (
    <div ref={ref} className="pinfo" role="dialog" aria-labelledby="pinfo-title">
      <button type="button" className="close" onClick={onClose} aria-label={t("lead.close")}>
        ×
      </button>
      <h3 id="pinfo-title">{t("banner.planetTitle")}</h3>
      <p className="psub">{t("banner.planetSub")}</p>
      {newest && (
        <Link className="pnew" to={`/khoa-hoc/${newest.slug}`}>
          <em>{t("banner.newBadge")}</em>
          <strong>{newest.title}</strong>
          {(newest.summary || newest.age_group) && <small>{newest.summary || t("courses.age", { age: newest.age_group })}</small>}
          <span aria-hidden="true">→</span>
        </Link>
      )}
      <div className="pgrid">
        {courses.slice(1).map((course) => (
          <Link key={course.id} className="pc" to={`/khoa-hoc/${course.slug}`}>
            {course.title}
          </Link>
        ))}
      </div>
      <hr />
      <p className="pnote">{t("banner.planetNote")}</p>
      <Link to="/khoa-hoc" className="btn">
        {t("banner.planetAll")}
      </Link>
    </div>
  );
}

export default function Banner({ courses }) {
  const { t } = useTranslation();
  const openLead = useLeadModal();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [planetOpen, setPlanetOpen] = useState(false);
  const [reduce] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [replay, setReplay] = useState(0);
  const touch = useRef(null);

  const categorySlides = CATEGORY_SLIDES.map((slide) => ({
    ...slide,
    courses: courses.filter((course) => course.category === slide.category),
  }));

  const newest = [...courses].sort((a, b) => (b.id || 0) - (a.id || 0)).slice(0, 4);
  const total = 1 + (newest.length > 0 ? 1 : 0) + categorySlides.length;
  const stopped = paused || planetOpen || reduce;

  const go = useCallback((next) => setIndex(((next % total) + total) % total), [total]);

  useEffect(() => {
    if (index >= total) setIndex(0);
  }, [index, total]);

  useEffect(() => {
    if (stopped) return undefined;
    const timer = setTimeout(() => go(index + 1), DURATION);
    return () => clearTimeout(timer);
  }, [index, stopped, go]);

  const onKeyDown = (event) => {
    if (event.target.closest("input, textarea, select")) return;
    if (event.key === "ArrowLeft") go(index - 1);
    if (event.key === "ArrowRight") go(index + 1);
  };

  const onTouchStart = (event) => {
    touch.current = event.touches[0].clientX;
  };

  const onTouchEnd = (event) => {
    if (touch.current === null) return;
    const delta = event.changedTouches[0].clientX - touch.current;
    if (Math.abs(delta) > 50) go(index + (delta < 0 ? 1 : -1));
    touch.current = null;
  };

  const slideProps = (position) => ({
    "aria-hidden": index !== position,
    inert: index !== position ? true : undefined,
    role: "group",
    "aria-roledescription": "slide",
    "aria-label": `${position + 1} / ${total}`,
  });

  let position = 0;

  return (
    <section
      className={`banner ${index === 0 ? "dk" : ""} ${paused || planetOpen ? "paused" : ""} ${reduce ? "still" : ""}`}
      aria-roledescription="carousel"
      aria-label={t("banner.label")}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setPaused(false)}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      style={{ "--dur": `${DURATION}ms` }}
    >
      <div className="track" style={{ transform: `translateX(-${index * 100}%)` }}>
        <div className="slide cosmic" {...slideProps(position++)}>
          <Cosmos />
          <SparkleGroup />
          <BluePlanet />
          <PeachPlanet />
          <div className="slide-wrap">
            <div>
              <h1>
                {t("banner.introLead")}
                <b key={`${replay}-${index === 0}`} className="astra-word" onClick={() => setReplay((value) => value + 1)}>
                  ASTRA
                </b>
              </h1>
              <p className="latin">{t("banner.latin")}</p>
              <div className="quote motto">
                <b>“Astra inclinant, sed non obligant”</b>
                <span>{t("banner.mottoText")}</span>
              </div>
              <p className="mission">
                {t("banner.mission")} <span aria-hidden="true">→</span>
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/#ve-astra" className="btn">
                  {t("banner.about")}
                </Link>
                <button type="button" className="btn line dotted" onClick={() => openLead()}>
                  {t("banner.consult")}
                </button>
              </div>
            </div>
          </div>
          <CourseConstellation courses={courses} />
          {courses.length > 0 && (
            <button type="button" className="yplanet" aria-expanded={planetOpen} aria-label={t("banner.planetHint")} onClick={() => setPlanetOpen((value) => !value)}>
              <YellowPlanet />
              <span className="yhint">{t("banner.planetHint")}</span>
            </button>
          )}
          {planetOpen && <PlanetInfo courses={newest.concat(courses.filter((course) => !newest.includes(course)))} onClose={() => setPlanetOpen(false)} />}
        </div>

        {newest.length > 0 &&
          (() => {
            const slot = position++;
            return (
              <div className="slide" {...slideProps(slot)}>
                <div className="slide-wrap">
                  <div>
                    <h2 className="mb-5 text-[clamp(30px,4.2vw,58px)] font-bold leading-[1.1]">
                      {t("banner.newLead")} <span className="block">{t("banner.newTitle")}</span>
                    </h2>
                    <div className="newlist">
                      {newest.map((course) => (
                        <Link key={course.id} to={`/khoa-hoc/${course.slug}`}>
                          {course.title}
                          <small>{course.summary || (course.age_group ? t("courses.age", { age: course.age_group }) : t(`category.${course.category}`))}</small>
                        </Link>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Link to={`/khoa-hoc/${newest[0].slug}`} className="btn">
                        {t("banner.viewCourse", { title: newest[0].title })}
                      </Link>
                      <button type="button" className="btn line" onClick={() => openLead(newest[0].id)}>
                        {t("banner.reserve")}
                      </button>
                    </div>
                  </div>
                  <Composition photo={playtime} active={index === slot} hint={t("banner.dustHint")} chips={newest.slice(0, 2).map((course) => course.title)} />
                </div>
              </div>
            );
          })()}

        {categorySlides.map((slide) => {
          const slot = position++;
          const key = `banner.${slide.category}`;
          const ielts = slide.extra === "ielts" && slide.courses.find((course) => course.slug === "ielts");
          return (
            <div key={slide.category} className="slide" {...slideProps(slot)}>
              <div className="slide-wrap">
                <div>
                  <h2 className="mb-5 text-[clamp(26px,3.5vw,46px)] font-medium">
                    {t(`${key}.lead`)}
                    <b className="block text-[1.4em] font-bold leading-[1.1]">{t(`category.${slide.category}`)}</b>
                  </h2>
                  <p>{t(`${key}.text`)}</p>
                  {slide.courses.length > 1 && (
                    <ul className="tags">
                      {slide.courses.slice(0, 8).map((course) => (
                        <li key={course.id}>
                          <Link to={`/khoa-hoc/${course.slug}`}>{course.title}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="flex flex-wrap gap-3">
                    {slide.primary === "lead" ? (
                      <button type="button" className="btn" onClick={() => openLead(slide.courses[0]?.id || "")}>
                        {t(`${key}.primary`)}
                      </button>
                    ) : (
                      <Link to={`/khoa-hoc?category=${slide.category}`} className="btn">
                        {t(`${key}.primary`)}
                      </Link>
                    )}
                    {ielts && (
                      <Link to={`/khoa-hoc/${ielts.slug}`} className="btn line">
                        {ielts.title}
                      </Link>
                    )}
                    {slide.extra === "trial" && (
                      <button type="button" className="btn line" onClick={() => openLead(slide.courses[0]?.id || "")}>
                        {t(`${key}.secondary`)}
                      </button>
                    )}
                  </div>
                </div>
                <Composition
                  photo={slide.photo}
                  active={index === slot}
                  hint={t("banner.dustHint")}
                  badge={slide.badge}
                  badgeAt={slide.badgeAt}
                  chips={[t(`${key}.chip1`), t(`${key}.chip2`)]}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="ctrl">
        <div className="inner">
          <button type="button" className="arrow" onClick={() => go(index - 1)} aria-label={t("banner.prev")}>
            ‹
          </button>
          <div className="dots" role="tablist" aria-label={t("banner.label")}>
            {Array.from({ length: total }, (_, dot) => (
              <button
                key={dot}
                type="button"
                role="tab"
                aria-selected={dot === index}
                aria-label={`${dot + 1} / ${total}`}
                className={`dot ${dot === index ? "on" : ""}`}
                onClick={() => go(dot)}
              >
                <i key={`${dot}-${index}`} />
              </button>
            ))}
          </div>
          <button type="button" className="arrow next" onClick={() => go(index + 1)} aria-label={t("banner.next")}>
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

function Composition({ photo, active, hint, badge, badgeAt = "tl", chips = [] }) {
  return (
    <div className="ph" aria-hidden="true">
      <span className="blob" />
      <span className="ring" />
      <span className="sparkle" />
      <StardustPhoto src={photo} active={active} hint={hint} />
      {badge && <img src={badge} alt="" className={`badge ${badgeAt}`} />}
      {chips[0] && (
        <span className="chip c1">
          <i>★</i>
          {chips[0]}
        </span>
      )}
      {chips[1] && (
        <span className="chip c2">
          <i>★</i>
          {chips[1]}
        </span>
      )}
    </div>
  );
}
