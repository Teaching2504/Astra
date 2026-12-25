export const LOCALES = ["vi", "en", "zh-Hans", "zh-Hant"];

const INTL_LOCALES = { vi: "vi-VN", en: "en-US", "zh-Hans": "zh-CN", "zh-Hant": "zh-TW" };

export const intlLocale = (locale) => INTL_LOCALES[locale] || INTL_LOCALES.vi;

export const formatDate = (value, locale) =>
  new Intl.DateTimeFormat(intlLocale(locale), { day: "numeric", month: "short", year: "numeric" }).format(new Date(value));

export const formatMoney = (amount, locale) =>
  new Intl.NumberFormat(intlLocale(locale), { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(amount);

export const CATEGORY_STYLES = {
  english: { tone: "bg-sky text-navy", cover: "from-sky to-lavender" },
  chinese: { tone: "bg-rose text-navy", cover: "from-rose to-lemon" },
  computer: { tone: "bg-mint text-navy", cover: "from-mint to-sky" },
};
