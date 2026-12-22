import { useState } from "react";
import { useTranslation } from "react-i18next";
import ufo from "../../assets/astra/ufo.svg";
import campus from "../../assets/astra/campus.svg";
import teacherQuote from "../../assets/astra/teacher-quote.webp";
import communication from "../../assets/sixcs/communication.webp";
import collaboration from "../../assets/sixcs/collaboration.webp";
import critical from "../../assets/sixcs/critical.webp";
import creativity from "../../assets/sixcs/creativity.webp";
import citizenship from "../../assets/sixcs/citizenship.webp";
import connectivity from "../../assets/sixcs/connectivity.webp";

const SIX_CS = [
  { key: "communication", image: communication, tone: "#cccefb" },
  { key: "collaboration", image: collaboration, tone: "#fef6d0" },
  { key: "critical", image: critical, tone: "#d6fef6" },
  { key: "creativity", image: creativity, tone: "#ebf7e5" },
  { key: "citizenship", image: citizenship, tone: "#efd5fc" },
  { key: "connectivity", image: connectivity, tone: "#bcdeff" },
];

function FlipCard({ item }) {
  const { t } = useTranslation();
  const [flipped, setFlipped] = useState(false);
  const en = t(`sixcs.items.${item.key}.en`);
  const vi = t(`sixcs.items.${item.key}.title`);

  return (
    <li>
      <button
        type="button"
        className={`sixcs-flip ${flipped ? "is-flipped" : ""}`}
        aria-pressed={flipped}
        onClick={() => setFlipped((value) => !value)}
        style={{ "--tone": item.tone }}
      >
        <span className="sixcs-face sixcs-front">
          <img src={item.image} alt="" loading="lazy" />
          <span className="sixcs-label">
            <b>{en}</b>
            {vi !== en && <span>{vi}</span>}
          </span>
        </span>
        <span className="sixcs-face sixcs-back">
          <b>{en}</b>
          {vi !== en && <span className="sixcs-back-title">{vi}</span>}
          <span className="sixcs-back-text">{t(`sixcs.items.${item.key}.text`)}</span>
        </span>
      </button>
    </li>
  );
}

export default function WhyAstra() {
  const { t } = useTranslation();

  return (
    <section className="relative bg-[#f8f9ff] pb-28 pt-16 lg:pb-40 lg:pt-24 dark:bg-night-surface/40">
      <img src={ufo} alt="" aria-hidden="true" className="pointer-events-none absolute -top-2 left-0 hidden w-[25%] max-w-[365px] lg:block dark:opacity-80 dark:invert" />
      <img src={campus} alt="" aria-hidden="true" className="pointer-events-none absolute -bottom-14 left-0 z-10 hidden w-[42%] max-w-[610px] lg:block dark:opacity-60 dark:invert" />

      <div className="relative mx-auto max-w-[1440px] px-6 lg:pl-[26%] lg:pr-[5%]">
        <h2 className="text-[30px] font-bold sm:text-[40px] md:text-[50px] lg:text-[60px]">{t("home.whyTitle")}</h2>
        <h3 className="mt-8 text-[22px] font-bold sm:text-[28px] lg:mt-12 lg:text-[35px]">{t("sixcs.title")}</h3>
        <p className="mt-1 text-[16px] font-medium text-[#333] sm:text-[18px] lg:text-[22px] dark:text-white/80">{t("sixcs.text")}</p>

        <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {SIX_CS.map((item) => (
            <FlipCard key={item.key} item={item} />
          ))}
        </ul>

        <h3 className="mt-16 text-[24px] font-bold sm:text-[30px] lg:text-[35px]">{t("sixcs.advisor.role")}</h3>
        <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,310px)_1fr] md:gap-12">
          <img src={teacherQuote} alt={`${t("sixcs.advisor.name")} – “${t("home.advisorQuote")}”`} loading="lazy" className="relative z-20 w-full max-w-[310px]" />
          <div className="pt-2">
            <h4 className="font-display text-[18px] font-bold text-[#333] dark:text-white">{t("sixcs.advisor.name")}</h4>
            <p className="mt-6 max-w-[590px] text-[16px] leading-[1.8] text-[#333] sm:text-[18px] dark:text-white/80">{t("sixcs.advisor.text")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
