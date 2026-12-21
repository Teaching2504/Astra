import { useEffect, useRef, useState } from "react";

const DURATION = 1600;

export default function CountUp({ value }) {
  const match = /^(\d+)(.*)$/.exec(value);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const numeric = Boolean(match);
  const ref = useRef(null);
  const [current, setCurrent] = useState(target);

  useEffect(() => {
    const element = ref.current;
    if (!numeric || !element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let frame = 0;
    setCurrent(0);

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const step = (now) => {
        const k = Math.min(1, (now - start) / DURATION);
        setCurrent(Math.round(target * (1 - (1 - k) ** 3)));
        if (k < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [numeric, target]);

  if (!numeric) return <b>{value}</b>;
  return (
    <b ref={ref}>
      {current}
      {suffix}
    </b>
  );
}
