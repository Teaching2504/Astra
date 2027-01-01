import { useTranslation } from "react-i18next";
import Banner from "../components/home/Banner";
import CourseMarquee from "../components/home/CourseMarquee";
import UnlockSection from "../components/home/UnlockSection";
import CourseCarousel from "../components/courses/CourseCarousel";
import AboutStats from "../components/about/AboutStats";
import AstraScene from "../components/about/AstraScene";
import WhyAstra from "../components/home/WhyAstra";
import NewsShowcase from "../components/home/NewsShowcase";
import useAllCourses from "../hooks/useAllCourses";
import usePosts from "../hooks/usePosts";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function Home() {
  const { i18n } = useTranslation();
  const { courses } = useAllCourses(i18n.language);
  const activities = usePosts({ postType: "activity,event", locale: i18n.language });
  const jobs = usePosts({ postType: "recruitment", locale: i18n.language });

  useDocumentTitle(null);

  return (
    <>
      <Banner courses={courses} />
      <CourseMarquee courses={courses} />
      <UnlockSection />
      <CourseCarousel courses={courses} />
      <WhyAstra />
      <NewsShowcase activities={activities.posts} jobs={jobs.posts} />
      <AboutStats />
      <AstraScene />
    </>
  );
}
