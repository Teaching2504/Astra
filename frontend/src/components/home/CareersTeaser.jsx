import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { postPath } from "../posts/PostCard";

export default function CareersTeaser({ posts }) {
  const { t } = useTranslation();
  if (posts.length === 0) return null;

  return (
    <section className="bg-yellow py-20 text-navy" id="tuyen-dung">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-6 lg:grid-cols-[1fr_1.6fr] lg:items-start">
        <div>
          <h2 className="mb-3.5 text-[clamp(22px,2.6vw,34px)] font-bold !text-navy">{t("home.careers")}</h2>
          <p className="max-w-md !text-navy">{t("home.careersText")}</p>
          <Link to="/tuyen-dung" className="btn line sm mt-4 !border-navy !text-navy">
            {t("posts.seeJobs")}
          </Link>
        </div>
        <ul className="grid gap-3">
          {posts.slice(0, 4).map((post) => (
            <li key={post.id}>
              <Link to={postPath(post)} className="block rounded-2xl bg-white p-5 shadow-[0_6px_20px_rgba(16,31,107,0.1)] transition hover:-translate-y-0.5">
                <h3 className="text-[15px] font-bold !text-navy">{post.title}</h3>
                {post.excerpt && <p className="m-0 mt-1.5 text-[12.5px] text-ink">{post.excerpt}</p>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
