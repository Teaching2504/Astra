import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import LeadForm from "../components/LeadForm";

const LeadModalContext = createContext(() => {});

export function LeadModalProvider({ children }) {
  const { t } = useTranslation();
  const [state, setState] = useState({ open: false, courseId: "" });
  const dialogRef = useRef(null);
  const lastFocus = useRef(null);

  const open = useCallback((courseId = "") => {
    lastFocus.current = document.activeElement;
    setState({ open: true, courseId });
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
            className="relative max-h-[92vh] w-full max-w-[480px] overflow-auto rounded-3xl bg-white p-7 shadow-[0_10px_40px_rgba(16,31,107,0.25)] sm:p-8 dark:bg-night-surface"
          >
            <button type="button" onClick={close} aria-label={t("lead.close")} className="absolute right-4 top-3 text-3xl leading-none text-navy dark:text-white">
              ×
            </button>
            <h3 id="lead-modal-title" className="pr-8 text-lg font-bold">
              {t("lead.title")}
            </h3>
            <p className="mb-5 mt-1 text-[12.5px]">{t("lead.text")}</p>
            <LeadForm compact defaultCourseId={state.courseId} onDone={close} />
          </div>
        </div>
      )}
    </LeadModalContext.Provider>
  );
}

export const useLeadModal = () => useContext(LeadModalContext);
