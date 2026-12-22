import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import useReveal from "../../hooks/useReveal";
import preschool from "../../assets/astra/course-preschool.svg";
import kids from "../../assets/astra/course-kids.svg";
import teens from "../../assets/astra/course-communication.svg";
import ielts from "../../assets/astra/course-ielts.svg";
import business from "../../assets/astra/course-business.svg";

const ILLUSTRATIONS = {
  "tieng-anh-mam-non": preschool,
  "tieng-anh-thieu-nhi": kids,
  "tieng-anh-thieu-nien": teens,
  ielts,
  "aptis-esol": business,
};

const AUTOPLAY = 5000;

function CourseArt({ course }) {
  const art = ILLUSTRATIONS[course.slug];
  if (art) return <img src={art} alt="" className="h-full w-full object-contain" />;

  return (
    <svg viewBox="0 0 304.9 162.891" className="h-full w-full" aria-hidden="true">
      <defs>
        <clipPath id={`course-art-${course.id}`}>
          <circle cx="152" cy="88" r="56" />
        </clipPath>
      </defs>
      <path d="M57.682,153.537c-.452.01-.905.02-1.357.02a56.33,56.33,0,0,1,0-112.66c.452,0,.905.01,1.357.02C40.369,45.294,25,59.132,18.955,73.456a62.055,62.055,0,0,0-5,26.678,58.1,58.1,0,0,0,43.725,53.4" transform="translate(0 9.334)" fill="#ffca00" opacity="0.5" />
      <path d="M189.605,144.351c.565.012,1.13.025,1.695.025a70.334,70.334,0,0,0,0-140.668c-.565,0-1.13.012-1.695.025,21.617,5.466,40.8,22.744,48.355,40.63A77.45,77.45,0,0,1,244.2,77.671a72.535,72.535,0,0,1-54.595,66.68" transform="translate(43.272 0.846)" fill="#889ef8" opacity="0.5" />
      <path d="M119.958,147.66l-4.6-13.859-3.381-10.194A51.359,51.359,0,0,0,72.648,45.112c-1.378-.107-2.775-.166-4.176-.166A51.352,51.352,0,0,0,23.459,71.563a54.273,54.273,0,0,0-6.276,22.126c-.048.863-.068,1.735-.068,2.609A51.366,51.366,0,0,0,68.477,147.66c1.387,0,2.775-.058,4.142-.165a51,51,0,0,0,19.467-5.585l13.572,2.8Z" transform="translate(3.906 10.258)" fill="#ffca00" />
      <path d="M118.648,141.575l6.082-18.344,4.476-13.5A67.979,67.979,0,0,1,181.265,5.848c1.823-.141,3.671-.219,5.52-.219a67.961,67.961,0,0,1,59.584,35.229,71.821,71.821,0,0,1,8.306,29.285c.064,1.142.09,2.3.09,3.453a67.986,67.986,0,0,1-67.98,67.98c-1.835,0-3.671-.077-5.482-.219a67.465,67.465,0,0,1-25.764-7.391l-17.963,3.706Z" transform="translate(27.078 1.285)" fill="#889ef8" />
      <circle cx="152" cy="88" r="59" fill="#fff" />
      {course.cover_image ? (
        <image href={course.cover_image} x="96" y="32" width="112" height="112" preserveAspectRatio="xMidYMid slice" clipPath={`url(#course-art-${course.id})`} />
      ) : (
        <circle cx="152" cy="88" r="56" fill="#d9e6fa" />
      )}
      <circle cx="152" cy="88" r="56" fill="none" stroke="#1c2469" strokeWidth="2.5" />
    </svg>
  );
}

function Chevron({ direction }) {
  return (
    <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={direction === "prev" ? "M15 4 7 12l8 8" : "M9 4l8 8-8 8"} />
    </svg>
  );
}

export default function CourseCarousel({ courses, title, text }) {
  const { t } = useTranslation();
  const track = useRef(null);
  const section = useRef(null);
  const [paused, setPaused] = useState(false);
  const [reduce] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  const step = useCallback(
    (direction) => {
      const el = track.current;
      if (!el || !el.firstElementChild) return;
      const width = el.firstElementChild.getBoundingClientRect().width;
      const max = el.scrollWidth - el.clientWidth - 2;
      const behavior = reduce ? "auto" : "smooth";
      if (direction > 0 && el.scrollLeft >= max) el.scrollTo({ left: 0, behavior });
      else if (direction < 0 && el.scrollLeft <= 2) el.scrollTo({ left: el.scrollWidth, behavior });
      else el.scrollBy({ left: direction * width, behavior });
    },
    [reduce],
  );

  useEffect(() => {
    if (reduce || paused || courses.length < 2) return undefined;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") step(1);
    }, AUTOPLAY);
    return () => window.clearInterval(timer);
  }, [reduce, paused, courses.length, step]);

  useReveal(section, courses.length > 0);

  if (courses.length === 0) return null;

  return (
    <section ref={section} className="bg-[#fef6d026] pb-24 pt-16 dark:bg-transparent" aria-roledescription="carousel">
      <div className="mx-auto max-w-[1440px] px-2 sm:px-6">
        <div data-reveal>
        <h2 className="text-center text-[30px] font-bold sm:text-[40px] md:text-[50px] lg:text-[60px]">{title ?? t("home.coursesTitle")}</h2>
        {(text ?? t("home.coursesText")) && (
          <p className="mx-auto mt-5 max-w-[480px] px-4 text-center text-[14px] leading-[1.8] text-ink sm:text-[16px] dark:text-white/75">{text ?? t("home.coursesText")}</p>
        )}
        </div>

        <div
          data-reveal="fade"
          className="relative mt-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label={t("home.prev")}
            className="absolute left-0 top-[200px] z-10 grid h-12 w-10 place-items-center text-[#7a7a7a] transition hover:text-navy sm:-left-1 dark:text-white/60 dark:hover:text-white"
          >
            <Chevron direction="prev" />
          </button>
          <ul ref={track} className="course-carousel mx-10 flex items-start snap-x snap-mandatory overflow-x-auto sm:mx-12">
            {courses.map((course) => (
              <li key={course.id} className="flex w-full shrink-0 snap-start flex-col items-center px-4 text-center sm:w-1/2 lg:w-1/3 lg:px-6">
                <Link to={`/khoa-hoc/${course.slug}`} className="block h-[150px] w-[270px] max-w-full" tabIndex={-1} aria-hidden="true">
                  <CourseArt course={course} />
                </Link>
                <h3 className="mt-8 max-w-[300px] text-[24px] font-bold leading-[1.2] sm:text-[30px]">
                  <Link to={`/khoa-hoc/${course.slug}`} className="hover:underline">
                    {course.title}
                  </Link>
                </h3>
                {course.summary && <p className="mt-4 max-w-[370px] text-[14px] leading-[1.8] text-ink sm:text-[16px] dark:text-white/75">{course.summary}</p>}
                <div className="pt-9">
                  <Link to={`/khoa-hoc/${course.slug}`} className="course-carousel-btn">
                    {t("home.details")}
                    <span aria-hidden="true">➞</span>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label={t("home.next")}
            className="absolute right-0 top-[200px] z-10 grid h-12 w-10 place-items-center text-[#7a7a7a] transition hover:text-navy sm:-right-1 dark:text-white/60 dark:hover:text-white"
          >
            <Chevron direction="next" />
          </button>
        </div>
      </div>
    </section>
  );
}
