import { useEffect, useRef, useState } from "react";

const POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const INTERACTIVE = "a, button, [role='button'], label, summary, select, .dot";
const TEXT = "input, textarea, [contenteditable='true']";

const canUse = () =>
  typeof window !== "undefined" &&
  window.matchMedia(POINTER_QUERY).matches &&
  !window.matchMedia(MOTION_QUERY).matches;

export default function StarCursor() {
  const [enabled, setEnabled] = useState(canUse);
  const starRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const pointer = window.matchMedia(POINTER_QUERY);
    const motion = window.matchMedia(MOTION_QUERY);
    const update = () => setEnabled(canUse());
    pointer.addEventListener("change", update);
    motion.addEventListener("change", update);
    return () => {
      pointer.removeEventListener("change", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const root = document.documentElement;
    const star = starRef.current;
    const ring = ringRef.current;
    const target = { x: -100, y: -100 };
    const trail = { x: -100, y: -100 };
    let frame = 0;
    let visible = false;

    root.classList.add("star-cursor");

    const render = () => {
      trail.x += (target.x - trail.x) * 0.18;
      trail.y += (target.y - trail.y) * 0.18;
      star.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      ring.style.transform = `translate3d(${trail.x}px, ${trail.y}px, 0)`;
      if (Math.abs(target.x - trail.x) > 0.1 || Math.abs(target.y - trail.y) > 0.1) {
        frame = requestAnimationFrame(render);
      } else {
        frame = 0;
      }
    };

    const setVisible = (value) => {
      visible = value;
      star.classList.toggle("on", value);
      ring.classList.toggle("on", value);
    };

    const onMove = (event) => {
      target.x = event.clientX;
      target.y = event.clientY;
      if (!visible) {
        trail.x = target.x;
        trail.y = target.y;
        setVisible(true);
      }
      const el = event.target instanceof Element ? event.target : null;
      const typing = Boolean(el?.closest(TEXT));
      const hovering = !typing && Boolean(el?.closest(INTERACTIVE));
      star.classList.toggle("hover", hovering);
      ring.classList.toggle("hover", hovering);
      star.classList.toggle("typing", typing);
      ring.classList.toggle("typing", typing);
      if (!frame) frame = requestAnimationFrame(render);
    };

    const onDown = () => ring.classList.add("press");
    const onUp = () => ring.classList.remove("press");
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      root.classList.remove("star-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={starRef} className="cursor-star" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22">
          <path
            d="M12 1.5l2.6 7.1 7.4.3-5.8 4.7 2 7.3L12 16.7l-6.2 4.2 2-7.3L2 8.9l7.4-.3z"
            fill="#ffca00"
            stroke="#101f6b"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </>
  );
}
