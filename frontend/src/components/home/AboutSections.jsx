import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import students1 from "../../assets/astra/students-1.jpg";
import students2 from "../../assets/astra/students-2.jpg";
import students3 from "../../assets/astra/students-3.jpg";
import teacherQuote from "../../assets/astra/teacher-quote.webp";
import planet from "../../assets/astra/planet.svg";
import ufo from "../../assets/astra/ufo.svg";
import stars from "../../assets/astra/stars.svg";
import campus from "../../assets/astra/campus.svg";

const FEATURES = [
  { key: "smart", image: students2 },
  { key: "active", image: students3 },
  { key: "reading", image: students1 },
];

const SIX_CS = ["communication", "collaboration", "critical", "creativity", "citizenship", "connectivity"];

export function AboutSection() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden py-24" id="ve-astra">
      <img src={planet} alt="" aria-hidden="true" className="pointer-events-none absolute -left-10 top-10 hidden w-40 opacity-80 lg:block dark:opacity-40" />
      <img src={stars} alt="" aria-hidden="true" className="pointer-events-none absolute right-6 top-6 w-56 opacity-70 dark:opacity-40" />
      <div className="relative mx-auto max-w-[1280px] px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#d99d00] dark:text-yellow">{t("about.eyebrow")}</p>
            <h2 className="mb-5 text-[clamp(22px,2.6vw,34px)] font-bold">{t("about.title")}</h2>
            <p className="mb-4">{t("about.text")}</p>
            <blockquote className="quote">
              <b>“Unlocks your future”</b>
              <span>{t("about.quote")}</span>
            </blockquote>
            <p className="m-0">{t("about.mission")}</p>
            <Link to="/ve-astra" className="btn mt-6">
              {t("about.more")}
            </Link>
          </div>
          <div className="relative">
            <img src={campus} alt="" aria-hidden="true" className="pointer-events-none absolute -bottom-10 -right-6 w-2/3 opacity-60 dark:invert dark:opacity-25" />
            <div className="relative grid grid-cols-2 gap-4">
              <img src={students1} alt={t("about.photoAlt")} loading="lazy" className="col-span-2 aspect-[16/9] w-full rounded-[28px] border-[6px] border-white object-cover shadow-[0_18px_50px_rgba(16,31,107,0.18)] dark:border-night-surface" />
              <img src={students2} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-[22px] border-[6px] border-white object-cover shadow-[0_12px_30px_rgba(16,31,107,0.15)] dark:border-night-surface" />
              <img src={students3} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-[22px] border-[6px] border-white object-cover shadow-[0_12px_30px_rgba(16,31,107,0.15)] dark:border-night-surface" />
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <article key={feature.key} className="card">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-yellow text-[15px] font-bold text-navy">{index + 1}</span>
              <h3 className="text-[15px] font-bold">{t(`about.features.${feature.key}.title`)}</h3>
              <p className="m-0 text-[12.5px]">{t(`about.features.${feature.key}.text`)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SixCsSection() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden bg-navy py-24 text-[#dfe4ff] dark:bg-[#08103a]">
      <img src={ufo} alt="" aria-hidden="true" className="pointer-events-none absolute -right-6 -top-4 w-40 opacity-30 invert lg:w-56" />
      <div className="relative mx-auto max-w-[1280px] px-6">
        <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-yellow">{t("sixcs.eyebrow")}</p>
        <h2 className="mb-3.5 text-[clamp(22px,2.6vw,34px)] font-bold !text-white">{t("sixcs.title")}</h2>
        <p className="lede">{t("sixcs.text")}</p>

        <div className="grid gap-10 lg:grid-cols-[1.7fr_1fr]">
          <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2 xl:grid-cols-3">
            {SIX_CS.map((item) => (
              <li key={item} className="border-t-2 border-white/15 pt-4">
                <p className="m-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-yellow">{t(`sixcs.items.${item}.en`)}</p>
                <h3 className="mt-1 text-[15px] font-bold !text-white">{t(`sixcs.items.${item}.title`)}</h3>
                <p className="m-0 mt-2 text-[12.5px] text-[#dfe4ff]/85">{t(`sixcs.items.${item}.text`)}</p>
              </li>
            ))}
          </ul>

          <aside className="h-fit rounded-3xl bg-white p-6 text-ink shadow-[0_18px_50px_rgba(0,0,0,0.25)] dark:bg-night-surface dark:text-white/85">
            <img src={teacherQuote} alt={t("sixcs.advisor.name")} loading="lazy" className="mx-auto w-full max-w-[300px]" />
            <p className="mb-1 mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#d99d00] dark:text-yellow">{t("sixcs.advisor.role")}</p>
            <h3 className="text-lg font-bold">{t("sixcs.advisor.name")}</h3>
            <p className="m-0 mt-2 text-[12.5px]">{t("sixcs.advisor.text")}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
