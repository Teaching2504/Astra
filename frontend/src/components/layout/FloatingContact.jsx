import { useTranslation } from "react-i18next";
import { telHref, useSettings } from "../../contexts/SettingsContext";
import { useLeadModal } from "../../contexts/LeadModalContext";
import ufo from "../../assets/astra/ufo-astronaut.svg";
import ChatWidget from "./ChatWidget";

function UfoButton() {
  const { t } = useTranslation();
  const openLead = useLeadModal();

  return (
    <button type="button" className="ufo-fab" onClick={() => openLead()} aria-label={t("lead.ufo")} title={t("lead.ufo")}>
      <span className="ufo-beam" aria-hidden="true" />
      <span className="ufo-glow" aria-hidden="true" />
      <img src={ufo} alt="" />
      <span className="ufo-hit" aria-hidden="true" />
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
      tone: "#e53935",
      icon: <path fill="#fff" d="M12 6a4 4 0 0 0-4 4c0 3 4 8 4 8s4-5 4-8a4 4 0 0 0-4-4zm0 5.5A1.5 1.5 0 1 1 12 8.5a1.5 1.5 0 0 1 0 3z" />,
      external: true,
    },
    zaloUrl && {
      href: zaloUrl,
      label: "Zalo",
      tone: "#2f80ed",
      icon: (
        <>
          <path d="M8.2 6.5h7.6a1.9 1.9 0 0 1 1.9 1.9v5.4a1.9 1.9 0 0 1-1.9 1.9h-4.4l-2.6 2v-2h-.6a1.9 1.9 0 0 1-1.9-1.9V8.4a1.9 1.9 0 0 1 1.9-1.9z" fill="none" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" />
          <text x="12" y="12.6" textAnchor="middle" fontFamily="sans-serif" fontWeight="800" fontSize="3.6" fill="#fff">
            Zalo
          </text>
        </>
      ),
      external: true,
    },
    hotline && {
      href: telHref(hotline),
      label: `${t("fab.call")} ${hotline}`,
      tone: "#8e44ad",
      icon: <path fill="#fff" d="M9 7.5c.5 2.7 2.8 5 5.5 5.5l1.3-1.3 2 .8v2.2c0 .6-.5 1-1 1-5 0-9-4-9-9 0-.6.4-1 1-1h2.2l.8 2z" />,
    },
  ].filter(Boolean);

  if (items.length === 0) {
    return (
      <>
        <UfoButton />
        <div className="fab-stack">
          <ChatWidget />
        </div>
      </>
    );
  }

  return (
    <>
      <UfoButton />
      <div className="fab-stack">
        <ChatWidget />
        {items.map((item, index) => (
          <a
            key={item.label}
            href={item.href}
            aria-label={item.label}
            title={item.label}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noreferrer" : undefined}
            className="fab-btn"
            style={{ "--tone": item.tone, "--delay": `${index * 0.5}s` }}
          >
            <span className="fab-ring" aria-hidden="true" />
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {item.icon}
            </svg>
          </a>
        ))}
      </div>
    </>
  );
}
