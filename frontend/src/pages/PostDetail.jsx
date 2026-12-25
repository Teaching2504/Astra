import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { useTranslation } from "react-i18next";
import Apis, { endpoints } from "../configs/Apis";
import PostCard, { NewTag, PostCover, PostMeta, isNewPost } from "../components/posts/PostCard";
import ApplyLink from "../components/posts/ApplyLink";
import { ErrorMessage, Spinner } from "../components/common/Status";
import { useSettings } from "../contexts/SettingsContext";
import usePosts from "../hooks/usePosts";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function PostDetail() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const settings = useSettings();
  const [state, setState] = useState({ post: null, loading: true, error: null });
  const [reloadKey, setReloadKey] = useState(0);
  const { post, loading, error } = state;
  const related = usePosts({ postType: post?.post_type, locale: i18n.language });

  useDocumentTitle(post?.title || null);

  useEffect(() => {
    const controller = new AbortController();
    setState((current) => ({ ...current, loading: true, error: null }));
    Apis.get(endpoints.post(slug), { params: { locale: i18n.language }, signal: controller.signal })
      .then((res) => setState({ post: res.data, loading: false, error: null }))
      .catch((err) => {
        if (controller.signal.aborted) return;
        const notFound = err.response?.status === 404;
        setState({ post: null, loading: false, error: { notFound, message: notFound ? t("posts.notFound") : err.response?.data?.error } });
      });
    return () => controller.abort();
  }, [slug, i18n.language, reloadKey, t]);

  const isJob = post?.post_type === "recruitment";
  const applyEmail = settings.hr_email || settings.email;
  const backTo = isJob ? "/tuyen-dung" : "/hoat-dong";
  const others = related.posts.filter((item) => item.slug !== slug).slice(0, 3);

  if (loading && !post) return <Spinner />;

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16">
        <ErrorMessage message={error.message} onRetry={error.notFound ? undefined : () => setReloadKey((value) => value + 1)} />
        <div className="mt-6 text-center">
          <Link to="/hoat-dong" className="btn line sm">
            {t("posts.back")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-[1280px] px-6 pt-8 lg:pt-12">
      <Link to={backTo} className="inline-flex items-center gap-2 text-[12px] font-semibold text-navy/70 hover:text-navy dark:text-white/70 dark:hover:text-white">
        ← {isJob ? t("posts.jobsTitle") : t("posts.newsTitle")}
      </Link>

      <div className="mx-auto mt-6 max-w-3xl">
        <div className="flex flex-wrap items-center gap-3">
          {isNewPost(post) && <NewTag />}
          <PostMeta post={post} className="dark:!text-white/60" />
        </div>
        <h1 className="mt-3 text-[clamp(24px,3.4vw,40px)] font-bold leading-tight">{post.title}</h1>
        {post.excerpt && <p className="mt-4 text-[15px] leading-relaxed">{post.excerpt}</p>}
        {post.locale !== i18n.language && <p className="mt-4 rounded-2xl bg-lemon px-5 py-3 text-[12.5px] text-navy">{t("posts.fallback")}</p>}
      </div>

      {post.cover_image && (
        <div className={`mx-auto mt-8 overflow-hidden rounded-3xl ${isJob ? "max-w-3xl" : "aspect-[16/8] max-w-4xl"}`}>
          {isJob ? <img src={post.cover_image} alt={post.title} className="h-auto w-full" /> : <PostCover post={post} />}
        </div>
      )}

      <div className="mx-auto mt-10 max-w-3xl">
        {post.body ? (
          <div className="post-body" dangerouslySetInnerHTML={{ __html: post.body }} />
        ) : (
          <p className="text-navy/60 dark:text-white/60">{t("posts.noBody")}</p>
        )}

        {isJob && (post.apply_url || applyEmail) && (
          <div className="mt-10 rounded-3xl bg-yellow p-7 text-navy">
            <h2 className="text-lg font-bold !text-navy">{t("posts.applyTitle")}</h2>
            <p className="mt-2 !text-navy">{t("posts.applyText")}</p>
            {applyEmail && (
              <p className="mt-2 !text-navy">
                <a href={`mailto:${applyEmail}`} className="font-semibold underline underline-offset-4">
                  {applyEmail}
                </a>
              </p>
            )}
            <ApplyLink post={post} className="btn line mt-4 !border-navy !text-navy" />
          </div>
        )}
      </div>

      {others.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-6 text-xl font-bold">{t("posts.related")}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((item, index) => (
              <PostCard key={item.id} post={item} index={index} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
