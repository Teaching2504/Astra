import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import Apis, { endpoints } from "../../configs/Apis";
import { useLeadModal } from "../../contexts/LeadModalContext";

const MAX_LENGTH = 500;
const MAX_HISTORY = 10;
const CHAT_TIMEOUT = 60000;

const LINK_PATTERN = /(https?:\/\/[^\s]+|\/khoa-hoc\/[a-z0-9-]+)/g;

function MessageText({ text }) {
  return text.split(LINK_PATTERN).map((part, index) => {
    if (index % 2 === 0) return part;
    const external = part.startsWith("http");
    const className = "font-semibold underline decoration-yellow decoration-2 underline-offset-2 break-all";
    return external ? (
      <a key={index} href={part} target="_blank" rel="noreferrer" className={className}>
        {part}
      </a>
    ) : (
      <Link key={index} to={part} className={className}>
        {part}
      </Link>
    );
  });
}

const recentHistory = (turns) => {
  const recent = turns.slice(-MAX_HISTORY);
  return recent[0]?.role === "assistant" ? recent.slice(1) : recent;
};

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
      <path
        d="M5 5.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7.5L7 21v-3.5H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z"
        fill="currentColor"
      />
      <path d="M12 8.2l.9 1.9 2.1.3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.4 2.1-.3z" fill="#ffca00" />
    </svg>
  );
}

export default function ChatWidget() {
  const { t, i18n } = useTranslation();
  const openLead = useLeadModal();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [turns, setTurns] = useState([]);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [mode, setMode] = useState("");
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    inputRef.current?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, sending, open]);

  const send = async (text) => {
    const message = text.trim().slice(0, MAX_LENGTH);
    if (!message || sending) return;

    setDraft("");
    setSending(true);
    setMessages((current) => [...current, { role: "user", text: message }]);

    try {
      const { data } = await Apis.post(
        endpoints.chat,
        { message, locale: i18n.language, history: recentHistory(turns) },
        { timeout: CHAT_TIMEOUT },
      );
      setMessages((current) => [...current, { role: "assistant", text: data.reply }]);
      setMode(data.mode);
      if (data.mode === "ai") {
        setTurns((current) => [...current, { role: "user", content: message }, { role: "assistant", content: data.reply }]);
      }
    } catch (error) {
      setMessages((current) => [...current, { role: "error", text: error.response?.data?.error || t("chat.error") }]);
    } finally {
      setSending(false);
      inputRef.current?.focus();
    }
  };

  const onSubmit = (event) => {
    event.preventDefault();
    send(draft);
  };

  const onKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      send(draft);
    }
  };

  const suggestions = t("chat.suggestions", { returnObjects: true });

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="astra-chat"
        aria-label={open ? t("chat.close") : t("chat.open")}
        title={open ? t("chat.close") : t("chat.open")}
        className="fab-btn text-navy"
        style={{ "--tone": "#ffca00" }}
      >
        {!open && <span className="fab-ring" aria-hidden="true" />}
        {open ? <span className="text-3xl leading-none">×</span> : <ChatIcon />}
        {!open && (
          <span className="pointer-events-none absolute right-[calc(100%+14px)] hidden whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs font-bold text-navy shadow-[0_4px_14px_rgba(16,31,107,0.25)] lg:block">
            {t("chat.label")}
          </span>
        )}
      </button>

      {open && (
        <section
          id="astra-chat"
          role="dialog"
          aria-labelledby="astra-chat-title"
          className="fixed bottom-[calc(12px+env(safe-area-inset-bottom,0px))] right-3 z-40 flex h-[min(560px,calc(100dvh-96px))] w-[calc(100vw-24px)] flex-col overflow-hidden rounded-3xl border-4 border-yellow bg-white text-navy shadow-[0_10px_40px_rgba(16,31,107,0.3)] motion-safe:animate-[chat-in_0.2s_ease-out] sm:bottom-[calc(18px+env(safe-area-inset-bottom,0px))] sm:right-[76px] sm:w-[380px]"
        >
          <header className="flex items-center gap-3 bg-navy px-5 py-3 text-white">
            <ChatIcon />
            <div className="min-w-0 grow">
              <h2 id="astra-chat-title" className="text-sm font-bold">
                {t("chat.title")}
              </h2>
              <p className="text-[11px] text-white/75">{t("chat.subtitle")}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                buttonRef.current?.focus();
              }}
              aria-label={t("chat.close")}
              title={t("chat.close")}
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-2xl leading-none text-white hover:bg-white/15"
            >
              ×
            </button>
          </header>

          <div ref={logRef} className="grow space-y-3 overflow-y-auto bg-paper px-4 py-4 text-[13px] leading-relaxed" aria-live="polite">
            <p className="max-w-[85%] whitespace-pre-line rounded-2xl rounded-tl-sm bg-white px-4 py-2.5 shadow-sm">{t("chat.greeting")}</p>

            {messages.length === 0 && Array.isArray(suggestions) && (
              <div className="flex flex-wrap gap-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => send(suggestion)}
                    className="rounded-full border-2 border-navy/15 bg-white px-3 py-1.5 text-left text-xs font-semibold hover:border-yellow"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            {messages.map((item, index) => (
              <p
                key={index}
                className={
                  item.role === "user"
                    ? "ml-auto max-w-[85%] whitespace-pre-line break-words rounded-2xl rounded-tr-sm bg-navy px-4 py-2.5 text-white"
                    : item.role === "error"
                      ? "max-w-[85%] rounded-2xl rounded-tl-sm bg-rose px-4 py-2.5 text-[#8a1c3c]"
                      : "max-w-[85%] whitespace-pre-line break-words rounded-2xl rounded-tl-sm bg-white px-4 py-2.5 shadow-sm"
                }
              >
                {item.role === "assistant" ? <MessageText text={item.text} /> : item.text}
              </p>
            ))}

            {sending && (
              <p className="inline-flex items-center gap-2 rounded-2xl rounded-tl-sm bg-white px-4 py-2.5 text-navy/70 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-yellow motion-safe:animate-pulse" aria-hidden="true" />
                {t("chat.typing")}
              </p>
            )}
          </div>

          <form onSubmit={onSubmit} className="border-t border-line bg-white px-3 pb-3 pt-2">
            <div className="flex items-end gap-2">
              <label htmlFor="astra-chat-input" className="sr-only">
                {t("chat.placeholder")}
              </label>
              <textarea
                id="astra-chat-input"
                ref={inputRef}
                rows={1}
                value={draft}
                maxLength={MAX_LENGTH}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={onKeyDown}
                placeholder={t("chat.placeholder")}
                className="max-h-28 min-h-[42px] grow resize-none rounded-2xl border-2 border-line px-3 py-2 text-[13px] text-navy outline-none focus:border-yellow"
              />
              <button
                type="submit"
                disabled={sending || !draft.trim()}
                className="h-[42px] shrink-0 rounded-2xl bg-yellow px-4 text-xs font-bold text-navy disabled:opacity-50"
              >
                {t("chat.send")}
              </button>
            </div>
            <div className="mt-2 flex items-center justify-between gap-2 text-[10.5px] text-navy/60">
              <span>{mode === "faq" ? t("chat.noteFaq") : t("chat.note")}</span>
              <button type="button" onClick={() => openLead("", { source: "chatbot" })} className="shrink-0 font-bold text-navy underline decoration-yellow decoration-2 underline-offset-2">
                {t("lead.cta")}
              </button>
            </div>
          </form>
        </section>
      )}
    </>
  );
}
