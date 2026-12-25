if Rails.env.development?
  samples = [
    { course: "ielts", days: 14, weekdays: [ 1, 3, 5 ], start_time: "18:00", end_time: "19:30", tuition_fee: nil },
    { course: "ielts", days: 45, weekdays: [ 6, 7 ], start_time: "08:00", end_time: "10:00", tuition_fee: nil },
    { course: "tieng-anh-thieu-nhi", days: 21, weekdays: [ 2, 4 ], start_time: "17:30", end_time: "19:00", tuition_fee: nil },
    { course: "tieng-trung-tre-em", days: 30, weekdays: [ 6 ], start_time: "09:00", end_time: "10:30", tuition_fee: nil }
  ]

  samples.each do |sample|
    course = Course.find_by!(slug: sample[:course])
    times = sample.slice(:weekdays, :start_time, :end_time)
    schedule = course.schedules.find { |item| item.weekdays == times[:weekdays] } || course.schedules.build
    schedule.update!(times.merge(start_date: Date.current + sample[:days], tuition_fee: sample[:tuition_fee], status: "open"))
  end

  puts "Course schedules (development samples): #{CourseSchedule.count}"
end
