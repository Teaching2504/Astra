import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { useTranslation } from "react-i18next";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import { telHref, useSettings } from "../contexts/SettingsContext";

const NAV_ITEMS = [
  { to: "/", key: "nav.home", end: true },
  { to: "/khoa-hoc", key: "nav.courses" },
];

const linkClass = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-semibold transition ${
    isActive ? "bg-navy text-white dark:bg-yellow dark:text-navy" : "text-navy hover:bg-navy/5 dark:text-white dark:hover:bg-white/10"
  }`;

export default function Header() {
  const { t } = useTranslation();
  const { hotline } = useSettings();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-ivory/85 backdrop-blur dark:border-white/10 dark:bg-night/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
        <Link to="/" className="shrink-0" aria-label="ASTRA">
          <Logo className="h-9 lg:h-11" />
        </Link>

        <nav className="ml-6 hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              {t(item.key)}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <LanguageSwitcher className="hidden sm:inline-flex" />
          <ThemeToggle />
          {hotline && (
            <a
              href={telHref(hotline)}
              className="hidden items-center gap-2 rounded-full bg-yellow px-5 py-2.5 text-sm font-bold text-navy shadow-sm transition hover:bg-yellow-dark lg:inline-flex"
            >
              <PhoneIcon />
              {hotline}
            </a>
          )}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("nav.close") : t("nav.menu")}
            className="grid h-10 w-10 place-items-center rounded-full text-navy hover:bg-navy/5 md:hidden dark:text-white dark:hover:bg-white/10"
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-line/70 px-4 pb-5 pt-3 md:hidden dark:border-white/10">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
                {t(item.key)}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <LanguageSwitcher className="inline-flex sm:hidden" />
            {hotline && (
              <a href={telHref(hotline)} className="inline-flex items-center gap-2 rounded-full bg-yellow px-5 py-2.5 text-sm font-bold text-navy">
                <PhoneIcon />
                {hotline}
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export function PhoneIcon({ className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2Z" />
    </svg>
  );
}
