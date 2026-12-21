import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import SectionHead from "./SectionHead";
import PostCard from "../posts/PostCard";

export default function LatestActivities({ posts }) {
  const { t } = useTranslation();
  if (posts.length === 0) return null;

  return (
    <section className="bg-white py-16 sm:py-24 dark:bg-night-surface/40" id="hoat-dong">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <SectionHead title={t("home.activities")} text={t("home.activitiesText")} />
          <Link to="/hoat-dong" className="btn line sm mb-8 self-start sm:mb-10 sm:self-auto">
            {t("posts.seeAll")}
          </Link>
        </div>
        <div className="rail flex gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((post, index) => (
            <PostCard key={post.id} post={post} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
