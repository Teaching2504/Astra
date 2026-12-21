import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { formatDate } from "../../utils/format";

const TONES = ["bg-sky", "bg-lemon", "bg-lavender", "bg-rose", "bg-mint"];
const NEW_DAYS = 7;
const NEW_TYPES = ["activity", "event"];

export const isNewPost = (post) => {
  if (!NEW_TYPES.includes(post.post_type) || !post.published_at) return false;
  const age = Date.now() - new Date(post.published_at).getTime();
  return age >= 0 && age < NEW_DAYS * 24 * 60 * 60 * 1000;
};

export function NewTag() {
  const { t } = useTranslation();
  return <span className="new-tag">{t("posts.new")}</span>;
}

export const postPath = (post) => `/bai-viet/${post.slug}`;

export function PostMeta({ post, className = "" }) {
  const { t, i18n } = useTranslation();
  return (
    <div className={`flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-navy/60 dark:text-white/60 ${className}`}>
      <span>{t(`postType.${post.post_type}`)}</span>
      {post.published_at && (
        <>
          <span aria-hidden="true">·</span>
          <time dateTime={post.published_at}>{formatDate(post.published_at, i18n.language)}</time>
        </>
      )}
    </div>
  );
}

export function PostCover({ post, index = 0, className = "" }) {
  if (post.cover_image) return <img src={post.cover_image} alt="" loading="lazy" className={`h-full w-full object-cover ${className}`} />;
  return (
    <div className={`grid h-full w-full place-items-center ${TONES[(post.id ?? index) % TONES.length]} ${className}`} aria-hidden="true">
      <span className="text-5xl font-extrabold text-navy/70">✦</span>
    </div>
  );
}

export default function PostCard({ post, index = 0 }) {
  const { t } = useTranslation();

  return (
    <Link to={postPath(post)} className="card group h-full !gap-0 overflow-hidden !p-0">
      <div className="relative aspect-[16/9] overflow-hidden">
        <PostCover post={post} index={index} className="transition duration-500 group-hover:scale-105" />
        {isNewPost(post) && (
          <span className="absolute left-3 top-3">
            <NewTag />
          </span>
        )}
      </div>
      <div className="flex grow flex-col gap-2 p-5">
        <PostMeta post={post} />
        <h3 className="text-[15px] font-bold">{post.title}</h3>
        {post.excerpt && <p className="m-0 line-clamp-3 text-[12.5px]">{post.excerpt}</p>}
        <span className="mt-auto inline-flex items-center gap-1 pt-3 text-[12px] font-semibold text-navy group-hover:gap-2 dark:text-yellow">
          {t("posts.read")}
          <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
