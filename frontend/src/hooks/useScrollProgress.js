import { useEffect } from "react";

const clamp = (value) => Math.min(1, Math.max(0, value));

export default function useScrollProgress(ref, onProgress) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    let frame = 0;

    const measure = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      const distance = element.offsetHeight - window.innerHeight;
      onProgress(distance > 0 ? clamp(-box.top / distance) : 1, box);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref, onProgress]);
}
