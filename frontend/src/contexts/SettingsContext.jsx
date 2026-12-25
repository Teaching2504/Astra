import { createContext, useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Apis, { endpoints } from "../configs/Apis";

const SettingsContext = createContext({});

export function SettingsProvider({ children }) {
  const { i18n } = useTranslation();
  const locale = i18n.language;
  const [settings, setSettings] = useState({});

  useEffect(() => {
    const controller = new AbortController();
    let timer;

    const load = (attempt) => {
      Apis.get(endpoints.settings, { params: { locale }, signal: controller.signal })
        .then((res) => setSettings(res.data))
        .catch(() => {
          if (controller.signal.aborted) return;
          timer = setTimeout(() => load(attempt + 1), Math.min(2000 * 2 ** attempt, 30000));
        });
    };

    load(0);
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [locale]);

  return <SettingsContext.Provider value={settings}>{children}</SettingsContext.Provider>;
}

export const useSettings = () => useContext(SettingsContext);

export const telHref = (phone) => (phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : undefined);

export const displayHotline = (hotline) => {
  const digits = hotline.replace(/\D/g, "");
  if (digits.length !== 10 || !digits.startsWith("0")) return hotline;
  return `+84 ${digits.slice(1, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
};
