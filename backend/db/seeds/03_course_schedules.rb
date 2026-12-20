if Rails.env.development?
  samples = [
    { course: "ielts", days: 14, schedule_text: "Thứ 2 – Thứ 4 – Thứ 6, 18:00 – 19:30 (lịch mẫu)", tuition_fee: 6_000_000 },
    { course: "ielts", days: 45, schedule_text: "Thứ 7 – Chủ nhật, 08:00 – 10:00 (lịch mẫu)", tuition_fee: 6_000_000 },
    { course: "tieng-anh-thieu-nhi", days: 21, schedule_text: "Thứ 3 – Thứ 5, 17:30 – 19:00 (lịch mẫu)", tuition_fee: nil },
    { course: "tieng-trung-tre-em", days: 30, schedule_text: "Thứ 7, 09:00 – 10:30 (lịch mẫu)", tuition_fee: nil }
  ]

  samples.each do |sample|
    course = Course.find_by!(slug: sample[:course])
    schedule = course.schedules.find_or_initialize_by(schedule_text: sample[:schedule_text])
    schedule.update!(start_date: Date.current + sample[:days], tuition_fee: sample[:tuition_fee], status: "open")
  end

  puts "Course schedules (development samples): #{CourseSchedule.count}"
end
