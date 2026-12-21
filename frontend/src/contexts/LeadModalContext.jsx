import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import LeadForm from "../components/lead/LeadForm";

const LeadModalContext = createContext(() => {});

export function LeadModalProvider({ children }) {
  const { t } = useTranslation();
  const [state, setState] = useState({ open: false, courseId: "", source: "form" });
  const dialogRef = useRef(null);
  const lastFocus = useRef(null);

  const open = useCallback((courseId = "", { source = "form" } = {}) => {
    lastFocus.current = document.activeElement;
    setState({ open: true, courseId, source });
  }, []);

  const close = useCallback(() => setState((current) => ({ ...current, open: false })), []);

  useEffect(() => {
    if (!state.open) {
      lastFocus.current?.focus?.();
      return undefined;
    }
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector("input")?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [state.open, close]);

  return (
    <LeadModalContext.Provider value={open}>
      {children}
      {state.open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy/60 p-5"
          onMouseDown={(event) => event.target === event.currentTarget && close()}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lead-modal-title"
            className="relative max-h-[92vh] w-full max-w-[540px] overflow-auto rounded-3xl border-4 border-yellow bg-white px-6 py-8 shadow-[0_10px_40px_rgba(16,31,107,0.25)] sm:px-11 sm:py-9 dark:bg-night-surface"
          >
            <button type="button" onClick={close} aria-label={t("lead.close")} className="absolute right-4 top-3 text-3xl leading-none text-navy dark:text-white">
              ×
            </button>
            <h3 id="lead-modal-title" className="px-6 text-center text-[clamp(24px,4vw,34px)] font-extrabold uppercase leading-tight">
              {t("lead.title")}
            </h3>
            <p className="mx-auto mb-6 mt-4 max-w-[400px] text-center text-[13px] leading-relaxed">{t("lead.text")}</p>
            <LeadForm compact defaultCourseId={state.courseId} source={state.source} onDone={close} />
          </div>
        </div>
      )}
    </LeadModalContext.Provider>
  );
}

export const useLeadModal = () => useContext(LeadModalContext);
