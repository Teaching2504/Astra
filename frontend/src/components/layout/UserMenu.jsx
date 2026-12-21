import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../contexts/AuthContext";

export default function UserMenu() {
  const { t } = useTranslation();
  const { user, ready, guest, logout } = useAuth();
  const { pathname, search } = useLocation();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => setOpen(false), [pathname, search]);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (event) => {
      if (!ref.current?.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!ready) return <span className="h-10 w-10" aria-hidden="true" />;

  if (!user) {
    const here = `${pathname}${search}`;
    const to = here === "/" ? "/dang-nhap" : `/dang-nhap?next=${encodeURIComponent(here)}`;

    return (
      <Link
        to={to}
        aria-label={t("auth.login")}
        title={guest ? `${t("auth.guestBadge")} · ${t("auth.login")}` : t("auth.login")}
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-navy transition hover:bg-navy/5 dark:text-white dark:hover:bg-white/10"
      >
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21a8 8 0 0 1 16 0" />
        </svg>
      </Link>
    );
  }

  const initial = user.full_name.trim().split(/\s+/).pop()?.charAt(0).toUpperCase() || "A";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="user-menu"
        aria-label={t("auth.account")}
        title={user.full_name}
        className="grid h-10 w-10 place-items-center rounded-full bg-yellow font-display text-[14px] font-bold text-navy transition hover:shadow-[0_6px_16px_rgba(255,202,0,0.45)]"
      >
        {initial}
      </button>
      {open && (
        <div
          id="user-menu"
          className="absolute right-0 top-[calc(100%+10px)] w-[250px] overflow-hidden rounded-2xl bg-white shadow-[0_12px_40px_rgba(16,31,107,0.18)] dark:bg-night-surface"
        >
          <div className="border-b border-line px-5 py-4 dark:border-white/10">
            <p className="truncate font-display text-[13px] font-bold text-navy dark:text-white">{t("auth.hello", { name: user.full_name })}</p>
            <p className="truncate text-[11.5px] text-ink/70 dark:text-white/60">{user.email}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              logout();
            }}
            className="flex w-full items-center gap-2 px-5 py-3.5 text-left text-[12.5px] font-semibold text-navy hover:bg-paper dark:text-white dark:hover:bg-white/5"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
            </svg>
            {t("auth.logout")}
          </button>
        </div>
      )}
    </div>
  );
}
