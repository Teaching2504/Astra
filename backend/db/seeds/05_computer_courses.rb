computer_courses = [
  {
    slug: "tin-hoc-thieu-nhi", age_group: "7-12", position: 1,
    translations: {
      vi: {
        title: "Tin Học Thiếu Nhi",
        summary: "Làm quen máy tính, gõ phím đúng cách và lập trình kéo thả với Scratch qua các trò chơi, câu chuyện.",
        description: "Trẻ học sử dụng máy tính an toàn, gõ 10 ngón, soạn văn bản đơn giản và tự tạo trò chơi, " \
                     "hoạt hình bằng Scratch để rèn tư duy logic và sáng tạo."
      },
      en: {
        title: "Computing for Kids",
        summary: "Basic computer skills, touch typing and block-based coding with Scratch through games and stories."
      }
    }
  },
  {
    slug: "tin-hoc-van-phong", age_group: nil, position: 2,
    translations: {
      vi: {
        title: "Tin Học Văn Phòng",
        summary: "Thành thạo Word, Excel, PowerPoint để học tập và làm việc hiệu quả.",
        description: "Soạn thảo và trình bày văn bản chuẩn, xử lý bảng tính với hàm và biểu đồ, thiết kế bài thuyết trình; " \
                     "học qua bài tập gắn với tình huống thực tế."
      },
      en: {
        title: "Office Computing",
        summary: "Master Word, Excel and PowerPoint for study and work."
      }
    }
  },
  {
    slug: "luyen-thi-chung-chi-tin-hoc", age_group: nil, position: 3,
    translations: {
      vi: {
        title: "Luyện Thi Chứng Chỉ Tin Học",
        summary: "Ôn luyện chứng chỉ MOS, IC3 và Ứng dụng CNTT cơ bản theo đúng cấu trúc đề thi.",
        description: "Hệ thống kiến thức theo từng phần thi, luyện đề mô phỏng và hướng dẫn kỹ năng làm bài để tự tin đạt chứng chỉ."
      },
      en: {
        title: "Computer Certificate Preparation",
        summary: "Exam preparation for MOS, IC3 and the Basic IT Skills certificate."
      }
    }
  }
]

computer_courses.each do |data|
  course = Course.find_or_initialize_by(slug: data[:slug])
  course.assign_attributes(data.except(:slug, :translations).merge(category: "computer"))
  course.status = "draft" if course.new_record?

  data[:translations].each do |locale, attributes|
    translation = course.translations.find { |item| item.locale == locale.to_s } ||
                  course.translations.build(locale: locale.to_s)
    translation.assign_attributes(attributes)
  end

  course.save!
end

puts "Computer courses: #{Course.computer.count}"
