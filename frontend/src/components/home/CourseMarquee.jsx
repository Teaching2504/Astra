export default function CourseMarquee({ courses }) {
  if (courses.length === 0) return null;

  return (
    <div className="overflow-hidden bg-navy py-4 text-white dark:bg-[#08103a]" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap text-[15px] font-semibold">
        {[...courses, ...courses].map((course, index) => (
          <span key={`${course.id}-${index}`} className="flex items-center gap-10">
            {course.title}
            <span className="text-yellow">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
