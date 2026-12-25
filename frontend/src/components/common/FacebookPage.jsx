import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSettings } from "../../contexts/SettingsContext";

const FB_LOCALES = { vi: "vi_VN", en: "en_US", "zh-Hans": "zh_CN" };
const MIN_WIDTH = 180;
const MAX_WIDTH = 500;

const cardHeight = (width) => {
  if (width >= 325) return 343;
  if (width >= 275) return 367;
  if (width >= 230) return 391;
  return 512;
};

export default function FacebookPage({ className = "" }) {
  const { t, i18n } = useTranslation();
  const { facebook_url: pageUrl } = useSettings();
  const boxRef = useRef(null);
  const [width, setWidth] = useState(MAX_WIDTH);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return undefined;
    const observer = new ResizeObserver(([entry]) => {
      const next = Math.round(Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, entry.contentRect.width)));
      setWidth((current) => (Math.abs(current - next) > 8 ? next : current));
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, [pageUrl]);

  if (!pageUrl) return null;

  const height = cardHeight(width);

  const params = new URLSearchParams({
    href: pageUrl,
    tabs: "",
    width: String(width),
    height: String(height),
    small_header: "false",
    adapt_container_width: "true",
    hide_cover: "false",
    show_facepile: "true",
    locale: FB_LOCALES[i18n.language] || "vi_VN",
  });

  return (
    <div ref={boxRef} className={`fb-page-box ${className}`}>
      <div className="fb-page-card">
        <iframe
          key={`${width}-${i18n.language}`}
          title={t("aboutPage.cta.facebook")}
          src={`https://www.facebook.com/plugins/page.php?${params}`}
          width={width}
          height={height}
          loading="lazy"
          allow="encrypted-media"
          style={{ border: "none", overflow: "hidden" }}
        />
      </div>
    </div>
  );
}
