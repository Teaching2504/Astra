import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import Logo from "../layout/Logo";
import LanguageSwitcher from "../layout/LanguageSwitcher";
import ThemeToggle from "../layout/ThemeToggle";
import background from "../../assets/astra/bg-header.png";
import girl from "../../assets/astra/girl.webp";
import suit from "../../assets/astra/astronaut.svg";
import planet from "../../assets/astra/planet.svg";
import stars from "../../assets/astra/stars.svg";

export const safeNext = (value) => (value && value.startsWith("/") && !value.startsWith("//") ? value : "/");

export default function AuthShell({ title, text, children, quote = true }) {
  const { t } = useTranslation();
  const night = useStarTouch();

  return (
    <div className="auth-page">
      <div aria-hidden="true" className="auth-bg" style={{ backgroundImage: `url(${background})` }} />
      <div aria-hidden="true" className="auth-scene">
        <div ref={night} className="auth-night">
          <i className="auth-dots" />
          <i className="auth-dots auth-dots-2" />
          <i className="auth-spark" style={{ left: "8%", top: "18%", "--s": "24px", animationDelay: "0s" }} />
          <i className="auth-spark" style={{ left: "12%", top: "22%", "--s": "14px", animationDelay: "-1.2s" }} />
          <i className="auth-spark" style={{ left: "46%", top: "10%", "--s": "16px", animationDelay: "-0.5s" }} />
          <i className="auth-spark" style={{ left: "58%", top: "88%", "--s": "22px", animationDelay: "-2s" }} />
          <i className="auth-spark" style={{ left: "92%", top: "48%", "--s": "26px", animationDelay: "-0.8s" }} />
          <i className="auth-spark" style={{ left: "96%", top: "53%", "--s": "14px", animationDelay: "-1.6s" }} />
          <i className="auth-spark" style={{ left: "30%", top: "70%", "--s": "12px", animationDelay: "-2.4s" }} />
          <i className="auth-spark" style={{ left: "70%", top: "32%", "--s": "12px", animationDelay: "-1s" }} />
          <i className="auth-meteor" style={{ left: "88%", top: "8%", animationDuration: "9s", animationDelay: "0.8s" }} />
          <i className="auth-meteor" style={{ left: "62%", top: "4%", animationDuration: "13s", animationDelay: "5s" }} />
          <i className="auth-meteor" style={{ left: "99%", top: "36%", animationDuration: "17s", animationDelay: "10s" }} />
        </div>
        <img src={stars} alt="" className="auth-stars auth-stars-a" />
        <img src={stars} alt="" className="auth-stars auth-stars-b" />
        <Hero />
      </div>

      <div className="absolute right-4 top-4 z-20 flex items-center gap-1.5 rounded-full bg-white/85 p-1 shadow-[0_6px_20px_rgba(16,31,107,0.12)] backdrop-blur dark:bg-night-surface/85">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>

      <main className="pointer-events-none relative z-10 flex min-h-screen flex-col items-center justify-center px-4 pb-8 pt-20 sm:px-8 md:pt-16 lg:items-start lg:ps-[14vw]">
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

const BURST_LIMIT = 12;
const BURST_ART = `<svg class="auth-burst-line" viewBox="0 0 80 40"><path d="M6 32 30 26 52 34 74 12" /><circle cx="6" cy="32" r="1.6" /><circle cx="30" cy="26" r="2" /><circle cx="52" cy="34" r="1.6" /></svg><i class="auth-burst-star" style="--s:22px;left:-16px;top:-4px"></i><i class="auth-burst-star" style="--s:28px;left:16px;top:-2px;animation-delay:.08s"></i>`;

function useStarTouch() {
  const ref = useRef(null);

  useEffect(() => {
    const layer = ref.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!layer) return undefined;

    const spawn = (event) => {
      if (still.matches || !document.documentElement.classList.contains("dark")) return;
      if (event.target.closest("input, button, a, label, select, textarea")) return;
      const bursts = layer.querySelectorAll(".auth-burst");
      if (bursts.length >= BURST_LIMIT) bursts[0].remove();
      const burst = document.createElement("span");
      burst.className = "auth-burst";
      burst.style.left = `${event.clientX}px`;
      burst.style.top = `${event.clientY}px`;
      burst.style.setProperty("--tilt", `${Math.round(Math.random() * 40 - 20)}deg`);
      burst.innerHTML = BURST_ART;
      burst.addEventListener("animationend", (end) => end.target === burst && burst.remove());
      layer.appendChild(burst);
    };

    window.addEventListener("pointerdown", spawn);
    return () => window.removeEventListener("pointerdown", spawn);
  }, []);

  return ref;
}

function Hero() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = window.matchMedia("(pointer: fine)");
    if (!el || !mouse.matches) return undefined;

    const follow = (event) => {
      if (still.matches) return;
      el.style.setProperty("--mx", (event.clientX / window.innerWidth - 0.5).toFixed(3));
      el.style.setProperty("--my", (event.clientY / window.innerHeight - 0.5).toFixed(3));
    };

    window.addEventListener("pointermove", follow);
    return () => window.removeEventListener("pointermove", follow);
  }, []);

  return (
    <div ref={ref} className="auth-hero">
      <img src={planet} alt="" className="auth-planet" />
      <div className="auth-kid">
        <img src={girl} alt="" className="auth-girl" />
        <img src={suit} alt="" className="auth-suit" />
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
