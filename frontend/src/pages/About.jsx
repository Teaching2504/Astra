import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import useDocumentTitle from "../hooks/useDocumentTitle";
import useReveal from "../hooks/useReveal";
import AboutHero from "../components/about/AboutHero";
import AboutPillars from "../components/about/AboutPillars";
import AboutMotto from "../components/about/AboutMotto";
import AboutCampus from "../components/about/AboutCampus";
import AboutTeam from "../components/about/AboutTeam";
import AboutCta from "../components/about/AboutCta";
import AstraScene from "../components/about/AstraScene";

export default function About() {
  const { t } = useTranslation();
  const pageRef = useRef(null);
  useDocumentTitle(t("nav.about"));
  useReveal(pageRef);

  useEffect(() => {
    const page = pageRef.current;
    if (!page || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      page.style.setProperty("--scroll", String(window.scrollY));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={pageRef} className="about-page">
      <AboutHero />
      <AboutPillars />
      <AboutMotto />
      <AboutCampus />
      <AboutTeam />
      <AboutCta />
      <AstraScene />
    </div>
  );
}
