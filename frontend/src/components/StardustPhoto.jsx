import { useEffect, useRef } from "react";

const CLEAR_RATIO = 0.45;
const SAMPLE = 64;
const MAX_DUST = 240;
const LIGHT_DUST = ["#ffffff", "#ffca00", "#101f6b", "#8297e3"];
const DARK_DUST = ["#ffffff", "#ffca00", "#d9e6fa", "#e6def8"];

function starPath(ctx, x, y, r) {
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const radius = i % 2 === 0 ? r : r * 0.32;
    const angle = (Math.PI / 4) * i - Math.PI / 2;
    ctx.lineTo(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius);
  }
  ctx.closePath();
}

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

export default function StardustPhoto({ src, active, hint }) {
  const frameRef = useRef(null);
  const photoRef = useRef(null);
  const fogRef = useRef(null);
  const dustRef = useRef(null);

  useEffect(() => {
    const frame = frameRef.current;
    const photo = photoRef.current;
    const fog = fogRef.current;
    const dust = dustRef.current;
    if (!frame || !photo || !fog || !dust) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      frame.classList.add("is-clear");
      return undefined;
    }

    const ctx = fog.getContext("2d");
    const dctx = dust.getContext("2d");
    const sample = document.createElement("canvas");
    sample.width = SAMPLE;
    sample.height = SAMPLE;
    const sctx = sample.getContext("2d", { willReadFrequently: true });
    const particles = [];
    let w = 0;
    let h = 0;
    let done = false;
    let last = null;
    let timer = 0;
    let frameId = 0;
    let checkedAt = 0;
    let painted = false;

    frame.classList.remove("is-clear", "is-touched");

    const palette = () => (document.documentElement.classList.contains("dark") ? DARK_DUST : LIGHT_DUST);

    function drawCover() {
      const ratio = Math.max(w / photo.naturalWidth, h / photo.naturalHeight);
      const iw = photo.naturalWidth * ratio;
      const ih = photo.naturalHeight * ratio;
      ctx.drawImage(photo, (w - iw) / 2, (h - ih) / 2, iw, ih);
    }

    function paint() {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = frame.clientWidth;
      h = frame.clientHeight;
      if (!w || !h) return;
      for (const canvas of [fog, dust]) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);

      if (photo.complete && photo.naturalWidth) {
        ctx.filter = "blur(8px) saturate(0.35) brightness(1.1)";
        drawCover();
        ctx.filter = "none";
      }

      const dark = document.documentElement.classList.contains("dark");
      const veil = ctx.createLinearGradient(0, 0, w, h);
      veil.addColorStop(0, dark ? "rgba(16, 31, 107, 0.82)" : "rgba(217, 230, 250, 0.8)");
      veil.addColorStop(1, dark ? "rgba(11, 22, 80, 0.86)" : "rgba(230, 222, 248, 0.84)");
      ctx.fillStyle = veil;
      ctx.fillRect(0, 0, w, h);

      const colors = palette();
      const specks = Math.round((w * h) / 650);
      for (let i = 0; i < specks; i += 1) {
        ctx.globalAlpha = 0.35 + Math.random() * 0.65;
        ctx.fillStyle = pick(colors);
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, 0.3 + Math.random() * 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < specks / 45; i += 1) {
        ctx.globalAlpha = 0.6 + Math.random() * 0.4;
        ctx.fillStyle = Math.random() < 0.5 ? "#ffffff" : "#ffca00";
        starPath(ctx, Math.random() * w, Math.random() * h, 2.5 + Math.random() * 3.5);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      painted = true;
    }

    function animate() {
      dctx.clearRect(0, 0, w, h);
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.97;
        p.vy = p.vy * 0.97 - 0.02;
        p.life -= 1;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        dctx.globalAlpha = Math.min(1, (p.life / p.max) * 1.4);
        dctx.fillStyle = p.color;
        if (p.star) {
          starPath(dctx, p.x, p.y, p.size * 2.2);
        } else {
          dctx.beginPath();
          dctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        }
        dctx.fill();
      }
      dctx.globalAlpha = 1;
      frameId = particles.length ? requestAnimationFrame(animate) : 0;
    }

    function scatter(x, y, spread, count, speed) {
      const colors = palette();
      for (let i = 0; i < count && particles.length < MAX_DUST; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const velocity = (0.3 + Math.random()) * speed;
        const max = 40 + Math.random() * 50;
        particles.push({
          x: x + (Math.random() - 0.5) * spread,
          y: y + (Math.random() - 0.5) * spread,
          vx: Math.cos(angle) * velocity,
          vy: Math.sin(angle) * velocity - 0.4,
          size: 0.6 + Math.random() * 1.6,
          star: Math.random() < 0.18,
          color: pick(colors),
          life: max,
          max,
        });
      }
      if (!frameId) frameId = requestAnimationFrame(animate);
    }

    function puff(x, y, r) {
      ctx.globalCompositeOperation = "destination-out";
      const glow = ctx.createRadialGradient(x, y, 0, x, y, r);
      glow.addColorStop(0, "rgba(0,0,0,0.95)");
      glow.addColorStop(0.6, "rgba(0,0,0,0.5)");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    function stroke(x, y) {
      const r = Math.max(40, Math.min(w, h) * 0.15);
      if (last) {
        const dx = x - last.x;
        const dy = y - last.y;
        const steps = Math.ceil(Math.hypot(dx, dy) / (r / 3));
        for (let i = 1; i <= steps; i += 1) puff(last.x + (dx * i) / steps, last.y + (dy * i) / steps, r);
      } else {
        puff(x, y, r);
      }
      scatter(x, y, r * 0.9, 3, 1.4);
      last = { x, y };
    }

    function clearedRatio() {
      try {
        sctx.clearRect(0, 0, SAMPLE, SAMPLE);
        sctx.drawImage(fog, 0, 0, SAMPLE, SAMPLE);
        const data = sctx.getImageData(0, 0, SAMPLE, SAMPLE).data;
        let clear = 0;
        for (let i = 3; i < data.length; i += 4) if (data[i] < 60) clear += 1;
        return clear / (SAMPLE * SAMPLE);
      } catch {
        return 0;
      }
    }

    function finish() {
      if (done) return;
      done = true;
      clearTimeout(timer);
      frame.classList.add("is-clear");
      scatter(w / 2, h / 2, Math.max(w, h), 90, 1.8);
    }

    function onMove(event) {
      if (done || event.pointerType === "touch" || !painted) return;
      const box = frame.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      frame.style.setProperty("--hx", `${x}px`);
      frame.style.setProperty("--hy", `${y}px`);
      frame.classList.add("is-touched");
      clearTimeout(timer);
      stroke(x, y);
      if (performance.now() - checkedAt > 250) {
        checkedAt = performance.now();
        if (clearedRatio() > CLEAR_RATIO) finish();
      }
    }

    function onLeave() {
      last = null;
    }

    function breathe(delay) {
      timer = setTimeout(() => {
        if (done) return;
        const start = performance.now();
        last = null;
        const step = (now) => {
          if (done) return;
          const k = Math.min(1, (now - start) / 1800);
          stroke(w * (-0.1 + k * 1.2), h * (0.5 + Math.sin(k * Math.PI * 3) * 0.2));
          if (k < 1) requestAnimationFrame(step);
          else finish();
        };
        requestAnimationFrame(step);
      }, delay);
    }

    const resize = new ResizeObserver(() => {
      if (!done) {
        paint();
        last = null;
      }
    });

    function begin() {
      paint();
      if (!active) return;
      frame.addEventListener("pointermove", onMove);
      frame.addEventListener("pointerleave", onLeave);
      breathe(window.matchMedia("(hover: none)").matches ? 900 : 4000);
    }

    resize.observe(frame);
    if (photo.complete) begin();
    else photo.addEventListener("load", begin, { once: true });

    return () => {
      done = true;
      clearTimeout(timer);
      cancelAnimationFrame(frameId);
      resize.disconnect();
      photo.removeEventListener("load", begin);
      frame.removeEventListener("pointermove", onMove);
      frame.removeEventListener("pointerleave", onLeave);
    };
  }, [active, src]);

  return (
    <div ref={frameRef} className="pic stardust">
      <img ref={photoRef} src={src} alt="" />
      <canvas ref={fogRef} className="fog" />
      <canvas ref={dustRef} className="dust" />
      {hint && <span className="dust-hint">{hint}</span>}
    </div>
  );
}
