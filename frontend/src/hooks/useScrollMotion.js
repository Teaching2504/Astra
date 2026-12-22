import { useEffect } from "react";

const clamp = (value, min = 0, max = 100) => Math.min(max, Math.max(min, value));

const withinRange = (passed, [start, end]) => clamp(((passed - start) / (end - start)) * 100);

export default function useScrollMotion(ref, { trackRef, axis = "y", speed = 0, negative = false, range = [0, 100], fade = null, settle = false }) {
  const [rangeStart, rangeEnd] = range;
  const [fadeStart, fadeEnd] = fade || [];

  useEffect(() => {
    const element = ref.current;
    const track = trackRef?.current || element?.parentElement;
    if (!element || !track) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.style.translate = "";
      element.style.opacity = "";
      return undefined;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const box = track.getBoundingClientRect();
      const viewport = window.innerHeight;
      const passed = clamp(((viewport - box.top) / (viewport + box.height)) * 100);
      let progress = withinRange(passed, [rangeStart, rangeEnd]);
      if (negative) progress = 100 - progress;
      const final = settle ? (negative ? 50 : -50) * speed : 0;
      const offset = -(progress - 50) * speed - final;
      element.style.translate = axis === "x" ? `${offset}px 0` : `0 ${offset}px`;
      if (fadeStart !== undefined) element.style.opacity = String(withinRange(passed, [fadeStart, fadeEnd]) / 100);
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
      element.style.translate = "";
      element.style.opacity = "";
    };
  }, [ref, trackRef, axis, speed, negative, rangeStart, rangeEnd, fadeStart, fadeEnd, settle]);
}
