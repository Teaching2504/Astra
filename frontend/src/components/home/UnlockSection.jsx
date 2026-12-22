import { useTranslation } from "react-i18next";
import hi from "../../assets/astra/hi.svg";
import nihao from "../../assets/astra/nihao.svg";

export default function UnlockSection() {
  const { t } = useTranslation();

  return (
    <section className="bg-[#fef6d026] dark:bg-transparent">
      <div className="mx-auto flex max-w-[1140px] flex-col items-center px-6 pb-4 pt-20 text-center sm:pt-24">
        <div className="flex items-start gap-3 sm:gap-4" aria-hidden="true">
          <img src={hi} alt="" className="mt-14 w-[78px] sm:mt-16 sm:w-[108px]" />
          <img src={nihao} alt="" className="w-[100px] sm:w-[138px]" />
        </div>
        <h2 className="mt-10 max-w-[75%] text-[20px] font-normal leading-[1.3] sm:mt-12 sm:text-[25px] md:text-[30px] lg:text-[40px] lg:leading-[50px]">
          {t("home.unlockLine")}
        </h2>
        <p className="mt-5 font-display text-[25px] font-bold leading-[1.3] text-navy sm:text-[30px] md:text-[40px] lg:text-[50px] lg:leading-[50px] dark:text-yellow">
          {t("home.unlockQuote")}
        </p>
      </div>
    </section>
  );
}
