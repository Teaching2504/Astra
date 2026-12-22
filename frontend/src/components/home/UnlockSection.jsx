import { useRef } from "react";
import { useTranslation } from "react-i18next";
import hi from "../../assets/astra/hi.svg";
import nihao from "../../assets/astra/nihao.svg";
import useReveal from "../../hooks/useReveal";
import useScrollMotion from "../../hooks/useScrollMotion";

export default function UnlockSection() {
  const { t } = useTranslation();
  const section = useRef(null);
  const hiRef = useRef(null);
  const nihaoRef = useRef(null);

  useReveal(section);
  useScrollMotion(hiRef, { trackRef: section, axis: "x", speed: 4, negative: true, range: [7, 66], fade: [30, 59], settle: true });
  useScrollMotion(nihaoRef, { trackRef: section, axis: "x", speed: 1.1, range: [0, 70], fade: [20, 80], settle: true });

  return (
    <section ref={section} className="overflow-hidden bg-[#fef6d026] dark:bg-transparent">
      <div className="mx-auto flex max-w-[1140px] flex-col items-center px-6 pb-4 pt-20 text-center sm:pt-24">
        <div className="flex items-start gap-3 sm:gap-4" aria-hidden="true">
          <img ref={hiRef} src={hi} alt="" className="mt-14 w-[78px] sm:mt-16 sm:w-[108px]" />
          <img ref={nihaoRef} src={nihao} alt="" className="w-[100px] sm:w-[138px]" />
        </div>
        <h2 data-reveal className="mt-10 max-w-[75%] text-[20px] font-normal leading-[1.3] sm:mt-12 sm:text-[25px] md:text-[30px] lg:text-[40px] lg:leading-[50px]">
          {t("home.unlockLine")}
        </h2>
        <p data-reveal="zoom-in" className="mt-5 font-display text-[25px] font-bold leading-[1.3] text-navy sm:text-[30px] md:text-[40px] lg:text-[50px] lg:leading-[50px] dark:text-yellow">
          {t("home.unlockQuote")}
        </p>
      </div>
    </section>
  );
}
