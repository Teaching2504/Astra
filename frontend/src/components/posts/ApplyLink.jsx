import { useTranslation } from "react-i18next";
import { useSettings } from "../../contexts/SettingsContext";

export default function ApplyLink({ post, className = "btn" }) {
  const { t } = useTranslation();
  const settings = useSettings();
  const email = settings.hr_email || settings.email;

  if (post.apply_url) {
    return (
      <a href={post.apply_url} target="_blank" rel="noreferrer" className={className}>
        {t("posts.apply")}
      </a>
    );
  }
  if (!email) return null;
  return (
    <a href={`mailto:${email}?subject=${encodeURIComponent(`${t("posts.applySubject")}: ${post.title}`)}`} className={className}>
      {t("posts.apply")}
    </a>
  );
}
