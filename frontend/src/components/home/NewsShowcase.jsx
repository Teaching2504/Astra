import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import astronautRope from "../../assets/astra/astronaut-rope.svg";
import { PostCover, postPath } from "../posts/PostCard";
import { formatDate } from "../../utils/format";

function PostDate({ post }) {
  const { i18n } = useTranslation();
  if (!post.published_at) return null;
  return (
    <time dateTime={post.published_at} className="block text-[12px] text-ink sm:text-[14px] dark:text-white/60">
      {formatDate(post.published_at, i18n.language)}
    </time>
  );
}

function Featured({ post }) {
  const { t } = useTranslation();

  return (
    <article className="grid gap-6 lg:grid-cols-[880fr_480fr] lg:gap-12">
      <Link to={postPath(post)} className="block aspect-[100/56] overflow-hidden rounded-[10px]" tabIndex={-1} aria-hidden="true">
        <PostCover post={post} className="transition duration-500 hover:scale-105" />
      </Link>
      <div className="flex flex-col pb-2 pr-5">
        <h3 className="text-[22px] font-bold sm:text-[25px]">
          <Link to={postPath(post)} className="hover:underline">
            {post.title}
          </Link>
        </h3>
        <div className="mb-5 mt-3">
          <PostDate post={post} />
        </div>
        {post.excerpt && <p className="m-0 line-clamp-4 text-[16px] leading-[1.6] text-ink sm:text-[18px] dark:text-white/75">{post.excerpt}</p>}
        <Link to={postPath(post)} className="mt-8 inline-flex items-center gap-4 self-end text-[14px] font-medium text-ink lg:mt-auto dark:text-white/80">
          {t("home.readMore")}
          <span className="grid h-10 w-10 place-items-center rounded-full bg-navy text-yellow dark:bg-yellow dark:text-navy" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12h17M14 6l6 6-6 6" />
            </svg>
          </span>
        </Link>
      </div>
    </article>
  );
}

function ThumbPost({ post }) {
  return (
    <article className="grid grid-cols-[minmax(0,238px)_1fr] gap-4">
      <Link to={postPath(post)} className="block aspect-[100/119] overflow-hidden rounded-[10px]" tabIndex={-1} aria-hidden="true">
        <PostCover post={post} className="transition duration-500 hover:scale-105" />
      </Link>
      <div>
        <h3 className="text-[18px] font-bold leading-[1.3] !text-[#333] sm:text-[22px] dark:!text-white">
          <Link to={postPath(post)} className="hover:underline">
            {post.title}
          </Link>
        </h3>
        <div className="mt-1">
          <PostDate post={post} />
        </div>
        {post.excerpt && <p className="m-0 mt-1 line-clamp-3 text-[14px] leading-[1.6] text-ink sm:text-[16px] dark:text-white/75">{post.excerpt}</p>}
      </div>
    </article>
  );
}

function ListPost({ post }) {
  return (
    <article>
      <h3 className="text-[18px] font-bold leading-[1.3] !text-[#333] sm:text-[22px] dark:!text-white">
        <Link to={postPath(post)} className="hover:underline">
          {post.title}
        </Link>
      </h3>
      <div className="mt-1">
        <PostDate post={post} />
      </div>
      {post.excerpt && <p className="m-0 mt-1 line-clamp-2 text-[14px] leading-[1.6] text-ink sm:text-[16px] dark:text-white/75">{post.excerpt}</p>}
    </article>
  );
}

export default function NewsShowcase({ activities, jobs }) {
  const { t } = useTranslation();
  const [featured, ...others] = activities;
  const job = jobs[0];
  const list = others.slice(0, 3);

  if (!featured) return null;

  return (
    <section className="relative pb-20 pt-24 lg:pt-36">
      <img src={astronautRope} alt="" aria-hidden="true" className="pointer-events-none absolute left-[2%] top-[110px] z-10 hidden w-[150px] xl:left-[8%] xl:block" />

      <div className="mx-auto max-w-[1440px] px-6 lg:px-20">
        <h2 className="text-center text-[30px] font-bold sm:text-[40px] md:text-[50px] lg:text-[60px]">{t("home.newsTitle")}</h2>

        <div className="mt-8 lg:mt-10">
          <Featured post={featured} />
        </div>

        {(job || list.length > 0) && (
          <>
            <hr className="my-[25px] border-0 border-t border-[#889ef8]" />
            <div className="grid gap-8 md:grid-cols-2 md:gap-0">
              {job && (
                <div className="md:pr-5">
                  <ThumbPost post={job} />
                </div>
              )}
              {list.length > 0 && (
                <div className={`grid content-start gap-4 md:border-l md:border-[#889ef8] md:pl-5 ${job ? "" : "md:col-start-2"}`}>
                  {list.map((post) => (
                    <ListPost key={post.id} post={post} />
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
