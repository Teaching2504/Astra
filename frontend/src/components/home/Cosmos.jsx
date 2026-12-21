import { useEffect, useRef } from "react";

const rand = (min, max) => min + Math.random() * (max - min);

export default function Cosmos({ className = "cosmos" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: -9999, y: -9999, px: 0, py: 0 };
    let width = 0;
    let height = 0;
    let stars = [];
    let dust = [];
    let sparks = [];
    let meteors = [];
    let nextMeteor = 0;
    let frame = 0;
    let visible = true;

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(36, Math.min(150, Math.round((width * height) / 13000)));
      stars = Array.from({ length: count }, () => ({
        x: rand(0, width),
        y: rand(0, height),
        ox: 0,
        oy: 0,
        r: rand(0.6, 2.1),
        depth: rand(0.2, 1),
        phase: rand(0, Math.PI * 2),
        speed: rand(0.6, 1.8),
        hot: Math.random() < 0.28,
      }));
      dust = Array.from({ length: Math.round(count / 3) }, () => ({
        x: rand(0, width),
        y: rand(0, height),
        vx: rand(-0.12, 0.12),
        vy: rand(-0.08, 0.04),
        r: rand(0.3, 0.9),
      }));
    };

    const spawnMeteor = (x = rand(width * 0.3, width), y = rand(-20, height * 0.35)) => {
      meteors.push({ x, y, vx: rand(-9, -6), vy: rand(3, 5), life: 1 });
    };

    const drawStar = (star, time) => {
      const twinkle = reduce ? 0.85 : 0.55 + 0.45 * Math.sin(time * 0.001 * star.speed + star.phase);
      const x = star.x + star.ox + pointer.px * star.depth;
      const y = star.y + star.oy + pointer.py * star.depth;
      ctx.globalAlpha = twinkle;
      ctx.fillStyle = star.hot ? "#ffe27a" : "#ffffff";
      ctx.beginPath();
      ctx.arc(x, y, star.r, 0, Math.PI * 2);
      ctx.fill();
      if (star.r > 1.6) {
        ctx.globalAlpha = twinkle * 0.25;
        ctx.beginPath();
        ctx.arc(x, y, star.r * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      return { x, y };
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      stars.forEach((star) => drawStar(star, 0));
      ctx.globalAlpha = 1;
    };

    const tick = (time) => {
      frame = requestAnimationFrame(tick);
      if (!visible) return;
      ctx.clearRect(0, 0, width, height);

      const positions = stars.map((star) => {
        const dx = star.x + star.ox - pointer.x;
        const dy = star.y + star.oy - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 140 && dist > 0) {
          const force = (140 - dist) / 140;
          star.ox += (dx / dist) * force * 2.2;
          star.oy += (dy / dist) * force * 2.2;
        }
        star.ox *= 0.94;
        star.oy *= 0.94;
        return { star, ...drawStar(star, time) };
      });

      const hot = positions.filter((item) => item.star.hot);
      ctx.strokeStyle = "#cdd6ff";
      ctx.lineWidth = 0.6;
      for (let i = 0; i < hot.length; i += 1) {
        for (let j = i + 1; j < hot.length; j += 1) {
          const dist = Math.hypot(hot[i].x - hot[j].x, hot[i].y - hot[j].y);
          if (dist < 120) {
            ctx.globalAlpha = (1 - dist / 120) * 0.35;
            ctx.beginPath();
            ctx.moveTo(hot[i].x, hot[i].y);
            ctx.lineTo(hot[j].x, hot[j].y);
            ctx.stroke();
          }
        }
      }

      ctx.fillStyle = "#c9d2ff";
      dust.forEach((particle) => {
        particle.x = (particle.x + particle.vx + width) % width;
        particle.y = (particle.y + particle.vy + height) % height;
        ctx.globalAlpha = 0.35;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        ctx.fill();
      });

      if (time > nextMeteor) {
        spawnMeteor();
        nextMeteor = time + rand(3500, 7500);
      }

      meteors = meteors.filter((meteor) => meteor.life > 0);
      meteors.forEach((meteor) => {
        meteor.x += meteor.vx;
        meteor.y += meteor.vy;
        meteor.life -= 0.012;
        const gradient = ctx.createLinearGradient(meteor.x, meteor.y, meteor.x - meteor.vx * 12, meteor.y - meteor.vy * 12);
        gradient.addColorStop(0, "rgba(255,255,255,0.95)");
        gradient.addColorStop(1, "rgba(255,255,255,0)");
        ctx.globalAlpha = Math.max(meteor.life, 0);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(meteor.x - meteor.vx * 12, meteor.y - meteor.vy * 12);
        ctx.stroke();
      });

      sparks = sparks.filter((spark) => spark.life > 0);
      sparks.forEach((spark) => {
        spark.x += spark.vx;
        spark.y += spark.vy;
        spark.vx *= 0.96;
        spark.vy = spark.vy * 0.96 + 0.03;
        spark.life -= 0.02;
        ctx.globalAlpha = Math.max(spark.life, 0);
        ctx.fillStyle = spark.color;
        ctx.beginPath();
        ctx.arc(spark.x, spark.y, spark.r, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1;
    };

    const host = canvas.parentElement;

    const onMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.px = (pointer.x / width - 0.5) * -18;
      pointer.py = (pointer.y / height - 0.5) * -12;
    };

    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const onClick = (event) => {
      if (event.target.closest("a, button")) return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      for (let i = 0; i < 22; i += 1) {
        const angle = (Math.PI * 2 * i) / 22;
        const speed = rand(1.5, 4);
        sparks.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, r: rand(1, 2.2), life: 1, color: Math.random() < 0.5 ? "#ffca00" : "#ffffff" });
      }
      spawnMeteor(x + 120, y - 80);
    };

    build();

    if (reduce) {
      drawStatic();
      const onResize = () => {
        build();
        drawStatic();
      };
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(canvas);

    const onVisibility = () => {
      visible = document.visibilityState === "visible";
    };

    window.addEventListener("resize", build);
    document.addEventListener("visibilitychange", onVisibility);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("click", onClick);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", build);
      document.removeEventListener("visibilitychange", onVisibility);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("click", onClick);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
