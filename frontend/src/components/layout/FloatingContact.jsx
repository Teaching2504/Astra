import { useTranslation } from "react-i18next";
import { telHref, useSettings } from "../../contexts/SettingsContext";
import { useLeadModal } from "../../contexts/LeadModalContext";
import ufo from "../../assets/astra/ufo-astronaut.svg";

function UfoButton() {
  const { t } = useTranslation();
  const openLead = useLeadModal();

  return (
    <button type="button" className="ufo-fab" onClick={() => openLead()} aria-label={t("lead.ufo")} title={t("lead.ufo")}>
      <span className="ufo-beam" aria-hidden="true" />
      <span className="ufo-glow" aria-hidden="true" />
      <img src={ufo} alt="" />
    </button>
  );
}

export default function FloatingContact() {
  const { t } = useTranslation();
  const { map_url: mapUrl, zalo_url: zaloUrl, hotline } = useSettings();

  const items = [
    mapUrl && {
      href: mapUrl,
      label: t("fab.map"),
      tone: "bg-[#e53935]",
      icon: <path fill="#fff" d="M12 6a4 4 0 0 0-4 4c0 3 4 8 4 8s4-5 4-8a4 4 0 0 0-4-4zm0 5.5A1.5 1.5 0 1 1 12 8.5a1.5 1.5 0 0 1 0 3z" />,
      external: true,
    },
    zaloUrl && {
      href: zaloUrl,
      label: "Zalo",
      tone: "bg-[#2f80ed]",
      icon: (
        <text x="12" y="15.5" textAnchor="middle" fontFamily="sans-serif" fontWeight="700" fontSize="7.5" fill="#fff">
          Zalo
        </text>
      ),
      external: true,
    },
    hotline && {
      href: telHref(hotline),
      label: `${t("fab.call")} ${hotline}`,
      tone: "bg-[#8e44ad]",
      icon: <path fill="#fff" d="M9 7.5c.5 2.7 2.8 5 5.5 5.5l1.3-1.3 2 .8v2.2c0 .6-.5 1-1 1-5 0-9-4-9-9 0-.6.4-1 1-1h2.2l.8 2z" />,
    },
  ].filter(Boolean);

  if (items.length === 0) return <UfoButton />;

  return (
    <>
      <UfoButton />
      <div className="fixed bottom-[calc(16px+env(safe-area-inset-bottom,0px))] right-3 z-30 grid gap-2 sm:bottom-[calc(20px+env(safe-area-inset-bottom,0px))] sm:right-4 sm:gap-2.5">
        {items.map((item) => (
          <a
            key={item.label}
            href={item.href}
            aria-label={item.label}
            title={item.label}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noreferrer" : undefined}
            className={`block h-11 w-11 rounded-full sm:h-[52px] sm:w-[52px] shadow-[0_6px_18px_rgba(0,0,0,0.25)] transition hover:-translate-y-0.5 ${item.tone}`}
          >
            <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
              {item.icon}
            </svg>
          </a>
        ))}
      </div>
    </>
  );
}
