import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { useTranslation } from "react-i18next";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import UserMenu from "./UserMenu";
import { useLeadModal } from "../../contexts/LeadModalContext";

const COURSE_LINKS = [
  { to: "/khoa-hoc?category=english", key: "category.english" },
  { to: "/khoa-hoc?category=chinese", key: "category.chinese" },
  { to: "/khoa-hoc?category=computer", key: "category.computer" },
  { to: "/khoa-hoc", key: "nav.allCourses" },
];

const LINKS = [
  { to: "/hoat-dong", key: "nav.activities" },
  { to: "/tuyen-dung", key: "nav.careers" },
];

const itemClass = "block whitespace-nowrap rounded-full px-3.5 py-3 text-[13px] font-semibold text-navy transition hover:text-[#d99d00] xl:px-2 2xl:px-3 dark:text-white dark:hover:text-yellow";

export default function Header() {
  const { t } = useTranslation();
  const openLead = useLeadModal();
  const { pathname, search, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    setOpen(false);
    setCoursesOpen(false);
  }, [pathname, search, hash]);

  useEffect(() => {
    if (!coursesOpen) return undefined;
    const onDown = (event) => {
      if (!menuRef.current?.contains(event.target)) setCoursesOpen(false);
    };
    const onKey = (event) => event.key === "Escape" && setCoursesOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [coursesOpen]);

  const navLinkClass = ({ isActive }) => `${itemClass} ${isActive ? "text-[#d99d00] dark:text-yellow" : ""}`;

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-[78px] bg-white shadow-[0_2px_18px_rgba(16,31,107,0.08)] dark:bg-night dark:shadow-[0_2px_18px_rgba(0,0,0,0.35)]">
      <div className="mx-auto flex h-full max-w-[1400px] items-center gap-4 px-5 xl:px-8">
        <Link to="/" className="shrink-0" aria-label="ASTRA">
          <Logo className="h-[44px] 2xl:h-[52px]" />
        </Link>

        <nav
          id="main-nav"
          aria-label="Main"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-[78px] max-h-[calc(100vh-78px)] flex-col overflow-auto bg-white px-5 pb-5 pt-3 shadow-[0_14px_30px_rgba(16,31,107,0.15)] xl:static xl:ml-2 2xl:ml-4 xl:flex xl:max-h-none xl:flex-row xl:items-center xl:gap-0.5 xl:overflow-visible xl:bg-transparent xl:p-0 xl:shadow-none dark:bg-night xl:dark:bg-transparent`}
        >
          <NavLink to="/" end className={navLinkClass}>
            {t("nav.home")}
          </NavLink>

          <NavLink to="/ve-astra" className={navLinkClass}>
            {t("nav.about")}
          </NavLink>

          <div ref={menuRef} className="relative">
            <button
              type="button"
              className={`${itemClass} flex w-full items-center justify-between gap-1.5 xl:w-auto ${pathname.startsWith("/khoa-hoc") ? "text-[#d99d00] dark:text-yellow" : ""}`}
              aria-expanded={coursesOpen}
              aria-controls="courses-menu"
              onClick={() => setCoursesOpen((value) => !value)}
            >
              {t("nav.courses")}
              <span aria-hidden="true" className={`text-[10px] transition ${coursesOpen ? "rotate-180" : ""}`}>
                ▾
              </span>
            </button>
            {coursesOpen && (
              <div
                id="courses-menu"
                className="pl-3 xl:absolute xl:left-0 xl:top-full xl:min-w-[230px] xl:rounded-2xl xl:bg-white xl:py-1.5 xl:pl-0 xl:shadow-[0_12px_40px_rgba(16,31,107,0.18)] xl:dark:bg-night-surface"
              >
                {COURSE_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block border-t border-[#e6e8f4] px-5 py-3 text-[12.5px] font-medium text-navy first:border-t-0 hover:bg-paper dark:border-white/10 dark:text-white dark:hover:bg-white/5"
                  >
                    {t(item.key)}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {LINKS.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass}>
              {t(item.key)}
            </NavLink>
          ))}
          <Link to="/#lien-he" className={itemClass}>
            {t("nav.contact")}
          </Link>

          <div className="mt-3 flex flex-wrap items-center gap-3 sm:hidden">
            <LanguageSwitcher align="left" />
          </div>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link
            to="/tim-kiem"
            aria-label={t("search.title")}
            title={t("search.title")}
            className="grid h-10 w-10 place-items-center rounded-full text-navy transition hover:bg-navy/5 dark:text-white dark:hover:bg-white/10"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </Link>
          <LanguageSwitcher className="hidden sm:inline-flex" />
          <ThemeToggle />
          <UserMenu />
          <button type="button" className="btn sm hidden md:inline-flex" onClick={() => openLead()}>
            {t("lead.cta")}
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="main-nav"
            aria-label={open ? t("nav.close") : t("nav.menu")}
            className="grid h-11 w-11 place-items-center rounded-full text-navy hover:bg-navy/5 xl:hidden dark:text-white dark:hover:bg-white/10"
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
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
