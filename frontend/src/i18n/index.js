import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import vi from "./locales/vi.json";
import en from "./locales/en.json";
import zhHans from "./locales/zh-Hans.json";
import zhHant from "./locales/zh-Hant.json";
import { LOCALES } from "../utils/format";

const STORAGE_KEY = "locale";

const detectLocale = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (LOCALES.includes(saved)) return saved;
  const browser = (navigator.language || "vi").toLowerCase();
  if (browser.startsWith("en")) return "en";
  if (/^zh-(tw|hk|mo|hant)/.test(browser)) return "zh-Hant";
  if (browser.startsWith("zh")) return "zh-Hans";
  return "vi";
};

i18n.use(initReactI18next).init({
  resources: {
    vi: { translation: vi },
    en: { translation: en },
    "zh-Hans": { translation: zhHans },
    "zh-Hant": { translation: zhHant },
  },
  lng: detectLocale(),
  fallbackLng: "vi",
  supportedLngs: LOCALES,
  interpolation: { escapeValue: false },
});

document.documentElement.lang = i18n.language;

i18n.on("languageChanged", (locale) => {
  localStorage.setItem(STORAGE_KEY, locale);
  document.documentElement.lang = locale;
});

export default i18n;
