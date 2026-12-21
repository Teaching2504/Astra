import { useId, useState } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import background from "../assets/astra/bg-header.png";
import astronaut from "../assets/astra/astronaut-rope.svg";
import stars from "../assets/astra/stars.svg";

export const safeNext = (value) => (value && value.startsWith("/") && !value.startsWith("//") ? value : "/");

export default function AuthShell({ title, text, children }) {
  const { t } = useTranslation();

  return (
    <div className="auth-page">
      <div aria-hidden="true" className="auth-bg" style={{ backgroundImage: `url(${background})` }} />
      <div aria-hidden="true" className="auth-scene">
        <img src={stars} alt="" className="auth-stars" />
        <div className="auth-astro">
          <span className="auth-rope" />
          <img src={astronaut} alt="" className="auth-astronaut" />
        </div>
      </div>

      <div className="absolute right-4 top-4 z-20 flex items-center gap-1.5 rounded-full bg-white/85 p-1 shadow-[0_6px_20px_rgba(16,31,107,0.12)] backdrop-blur dark:bg-night-surface/85">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>

      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 pb-12 pt-20 sm:px-8 md:items-start md:ps-[6vw] lg:ps-[14vw]">
        <div className="auth-card w-full max-w-[31rem] rounded-[2rem] bg-white px-7 py-9 shadow-[0_24px_60px_-20px_rgba(16,31,107,0.35)] sm:px-10 sm:py-10 dark:bg-night-surface dark:ring-1 dark:ring-white/10">
          <Link to="/" aria-label={t("auth.backHome")} className="inline-block">
            <Logo className="h-14" />
          </Link>
          <h1 className="mt-3 text-[1.9rem] font-extrabold">{title}</h1>
          <p className="mt-2 text-[13px] text-ink/80 dark:text-white/70">{text}</p>
          {children}
        </div>

        <blockquote className="mt-6 w-full max-w-[31rem] rounded-e-2xl border-s-4 border-yellow bg-white/85 py-3 pe-4 ps-5 text-[12.5px] leading-relaxed backdrop-blur-sm lg:bg-transparent lg:py-0 lg:pe-0 lg:backdrop-blur-none dark:bg-night-surface/70 lg:dark:bg-transparent">
          <p>{t("auth.quoteIntro")}</p>
          <p className="my-1 font-display text-[15px] font-bold text-navy dark:text-yellow">“Astra inclinant, sed non obligant”</p>
          <p>{t("auth.quoteText")}</p>
        </blockquote>
      </main>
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
