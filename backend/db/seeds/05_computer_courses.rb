computer_courses = [
  {
    slug: "tin-hoc-thieu-nhi", age_group: "7-12", position: 1,
    translations: {
      vi: {
        title: "Tin Học Trẻ Em",
        summary: "Làm quen máy tính, gõ phím đúng cách và lập trình kéo thả với Scratch qua các trò chơi, câu chuyện.",
        description: "Trẻ học sử dụng máy tính an toàn, gõ 10 ngón, soạn văn bản đơn giản và tự tạo trò chơi, " \
                     "hoạt hình bằng Scratch để rèn tư duy logic và sáng tạo."
      },
      en: {
        title: "Computing for Kids",
        summary: "Basic computer skills, touch typing and block-based coding with Scratch through games and stories."
      },
      "zh-Hans": {
        title: "少儿电脑课",
        summary: "通过游戏和故事认识电脑、学习正确打字，并用 Scratch 进行积木式编程。"
      }
    }
  }
]

computer_courses.each do |data|
  course = Course.find_or_initialize_by(slug: data[:slug])
  course.assign_attributes(data.except(:slug, :translations).merge(category: "computer"))
  course.status = "published" if course.new_record?

  data[:translations].each do |locale, attributes|
    translation = course.translations.find { |item| item.locale == locale.to_s } ||
                  course.translations.build(locale: locale.to_s)
    translation.assign_attributes(attributes)
  end

  course.save!
end

puts "Computer courses: #{Course.computer.count}"
