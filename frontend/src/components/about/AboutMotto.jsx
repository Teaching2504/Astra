import { useEffect, useRef } from "react";

const TRAVEL = 18;

export default function AboutMotto() {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let frame = 0;

    const update = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      const viewport = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (viewport - box.top) / (viewport + box.height)));
      element.style.setProperty("--shift", ((0.5 - progress) * 2 * TRAVEL).toFixed(2));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <p ref={ref} className="about-motto" data-reveal="zoom">
      <span>“Unlocks your future”</span>
    </p>
  );
}
