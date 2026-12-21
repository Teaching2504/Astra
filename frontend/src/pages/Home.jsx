import { useTranslation } from "react-i18next";
import Banner from "../components/home/Banner";
import CourseMarquee from "../components/home/CourseMarquee";
import FeaturedCourses from "../components/home/FeaturedCourses";
import { AboutSection, SixCsSection } from "../components/home/AboutSections";
import LatestActivities from "../components/home/LatestActivities";
import CareersTeaser from "../components/home/CareersTeaser";
import ContactSection from "../components/home/ContactSection";
import useAllCourses from "../hooks/useAllCourses";
import usePosts from "../hooks/usePosts";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function Home() {
  const { i18n } = useTranslation();
  const { courses, loading, error, retry } = useAllCourses(i18n.language);
  const activities = usePosts({ postType: "activity,event", locale: i18n.language });
  const jobs = usePosts({ postType: "recruitment", locale: i18n.language });

  useDocumentTitle(null);

  return (
    <>
      <Banner courses={courses} />
      <CourseMarquee courses={courses} />
      <FeaturedCourses courses={courses} loading={loading} error={error} onRetry={retry} />
      <AboutSection />
      <SixCsSection />
      <LatestActivities posts={activities.posts.slice(0, 4)} />
      <CareersTeaser posts={jobs.posts} />
      <ContactSection />
    </>
  );
}
