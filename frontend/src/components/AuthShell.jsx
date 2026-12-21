import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import background from "../assets/astra/bg-header.png";
import astronaut from "../assets/astra/astronaut-rope.svg";
import stars from "../assets/astra/stars.svg";

export const safeNext = (value) => (value && value.startsWith("/") && !value.startsWith("//") ? value : "/");

export default function AuthShell({ title, text, children, quote = true }) {
  const { t } = useTranslation();

  return (
    <div className="auth-page">
      <div aria-hidden="true" className="auth-bg" style={{ backgroundImage: `url(${background})` }} />
      <div aria-hidden="true" className="auth-scene">
        <img src={stars} alt="" className="auth-stars" />
        <Astronaut />
      </div>

      <div className="absolute right-4 top-4 z-20 flex items-center gap-1.5 rounded-full bg-white/85 p-1 shadow-[0_6px_20px_rgba(16,31,107,0.12)] backdrop-blur dark:bg-night-surface/85">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>

      <main className="pointer-events-none relative z-10 flex min-h-screen flex-col items-center justify-center px-4 pb-8 pt-20 sm:px-8 md:pt-16 md:items-start md:ps-[6vw] lg:ps-[14vw]">
        <div className="auth-card pointer-events-auto w-full max-w-[27rem] rounded-[1.75rem] bg-white px-6 py-7 shadow-[0_24px_60px_-20px_rgba(16,31,107,0.35)] sm:px-8 sm:py-8 dark:bg-[#1d2c70] dark:ring-1 dark:ring-white/20 dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)]">
          <Link to="/" aria-label={t("auth.backHome")} className="inline-block">
            <Logo className="h-11" />
          </Link>
          <h1 className="mt-2 text-[1.6rem] font-extrabold">{title}</h1>
          <p className="mt-1 text-[12.5px] text-ink/80 dark:text-white/70">{text}</p>
          {children}
        </div>

        {quote && (
          <blockquote className="pointer-events-auto mt-4 w-full max-w-[27rem] rounded-e-2xl border-s-4 border-yellow bg-white/85 py-3 pe-4 ps-5 text-[12px] leading-relaxed backdrop-blur-sm lg:bg-transparent lg:py-0 lg:pe-0 lg:backdrop-blur-none dark:bg-night-surface/70 lg:dark:bg-transparent">
            <p>{t("auth.quoteIntro")}</p>
            <p className="my-1 font-display text-[14px] font-bold text-navy dark:text-yellow">“Astra inclinant, sed non obligant”</p>
            <p>{t("auth.quoteText")}</p>
          </blockquote>
        )}
      </main>
    </div>
  );
}

const SPRING = "transform 1.6s cubic-bezier(0.18, 1.9, 0.4, 1)";
const MAX_SWING = 55;

function Astronaut() {
  const ref = useRef(null);
  const drag = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = window.matchMedia("(pointer: fine)");
    if (!el || !mouse.matches) return undefined;

    const follow = (event) => {
      if (drag.current || still.matches) return;
      const box = el.getBoundingClientRect();
      const offset = (event.clientX - (box.left + box.width / 2)) / window.innerWidth;
      el.style.transition = "transform 1.2s ease-out";
      el.style.transform = `rotate(${Math.max(-8, Math.min(8, -offset * 16))}deg)`;
    };

    window.addEventListener("pointermove", follow);
    return () => window.removeEventListener("pointermove", follow);
  }, []);

  const angleTo = (event) => {
    const { x, y } = drag.current;
    return (-Math.atan2(event.clientX - x, Math.max(event.clientY - y, 1)) * 180) / Math.PI;
  };

  const start = (event) => {
    const el = ref.current;
    const x = el.offsetLeft + el.offsetWidth / 2;
    const y = el.offsetTop;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x, y };
    drag.current.from = angleTo(event);
    drag.current.base = new DOMMatrix(getComputedStyle(el).transform);
    drag.current.base = (Math.atan2(drag.current.base.b, drag.current.base.a) * 180) / Math.PI;
    el.style.transition = "none";
    el.classList.add("is-dragging");
  };

  const move = (event) => {
    if (!drag.current) return;
    const angle = drag.current.base + angleTo(event) - drag.current.from;
    ref.current.style.transform = `rotate(${Math.max(-MAX_SWING, Math.min(MAX_SWING, angle))}deg)`;
  };

  const release = () => {
    if (!drag.current) return;
    drag.current = null;
    const el = ref.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.classList.remove("is-dragging");
    el.style.transition = still ? "transform 0.3s ease-out" : SPRING;
    el.style.transform = "rotate(0deg)";
  };

  return (
    <div ref={ref} className="auth-astro">
      <div className="auth-astro-float">
        <span className="auth-rope" />
        <img
          src={astronaut}
          alt=""
          draggable="false"
          className="auth-astronaut"
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={release}
          onPointerCancel={release}
        />
      </div>
    </div>
  );
}

export function AuthField({ label, name, error, hint, children }) {
  return (
    <label className="field auth-field">
      <span>
        {label}
        {hint && <em className="ms-1 font-normal not-italic text-ink/60 dark:text-white/50">({hint})</em>}
      </span>
      {children}
      {error && (
        <span id={`${name}-error`} className="text-[11.5px] font-normal text-[#c0392b] dark:text-rose">
          {error}
        </span>
      )}
    </label>
  );
}

export function PasswordInput({ name, value, onChange, autoComplete, error }) {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  const id = useId();

  return (
    <span className="relative block">
      <input
        id={id}
        name={name}
        type={visible ? "text" : "password"}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        maxLength={72}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className="pe-12"
      />
      <button
        type="button"
        onClick={() => setVisible((current) => !current)}
        aria-label={visible ? t("auth.hidePassword") : t("auth.showPassword")}
        aria-controls={id}
        className="absolute inset-y-0 end-1 my-auto grid h-10 w-10 place-items-center rounded-full text-navy/70 hover:bg-navy/5 dark:text-white/70 dark:hover:bg-white/10"
      >
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
          <circle cx="12" cy="12" r="3" />
          {visible && <path d="M3 3l18 18" />}
        </svg>
      </button>
    </span>
  );
}

export function FormMessage({ status }) {
  if (!status.message) return null;

  return (
    <p role="alert" className="rounded-xl bg-rose/60 px-4 py-3 text-[12.5px] font-medium text-[#9c2452] dark:bg-rose/15 dark:text-rose">
      {status.message}
    </p>
  );
}
