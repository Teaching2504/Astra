import { createContext, useContext, useEffect, useState } from "react";
import Apis, { endpoints } from "../configs/Apis";

const SettingsContext = createContext({});

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState({});

  useEffect(() => {
    const controller = new AbortController();
    Apis.get(endpoints.settings, { signal: controller.signal })
      .then((res) => setSettings(res.data))
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return <SettingsContext.Provider value={settings}>{children}</SettingsContext.Provider>;
}

export const useSettings = () => useContext(SettingsContext);

export const telHref = (phone) => (phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : undefined);
