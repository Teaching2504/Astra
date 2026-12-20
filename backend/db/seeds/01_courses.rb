courses = [
  {
    slug: "tieng-anh-mam-non", category: "english", age_group: "4-12", position: 1,
    translations: {
      vi: {
        title: "Tiếng Anh Mầm Non",
        summary: "Chương trình Joy English giúp trẻ 4–12 tuổi làm quen tiếng Anh qua truyện kể, bài hát và tương tác thực tế.",
        description: "Trẻ được học tiếng Anh một cách tự nhiên qua câu chuyện, bài hát và các hoạt động tương tác trong lớp."
      },
      en: {
        title: "Preschool English",
        summary: "The Joy English programme helps children aged 4–12 discover English through stories, songs and real interaction."
      }
    }
  },
  {
    slug: "tieng-anh-thieu-nhi", category: "english", age_group: "6-12", position: 2,
    translations: {
      vi: {
        title: "Tiếng Anh Thiếu Nhi",
        summary: "Chương trình Joy cho Thiếu Nhi lồng ghép truyện cổ tích, phát triển đều 4 kỹ năng nghe – nói – đọc – viết.",
        description: "Học viên học kết hợp trên lớp và nền tảng E-learning, hướng tới chuẩn đầu ra TOEIC 225–549 tương đương trình độ THCS."
      },
      en: {
        title: "English for Kids",
        summary: "Joy for Kids blends fairy tales with balanced listening, speaking, reading and writing practice."
      }
    }
  },
  {
    slug: "tieng-anh-thieu-nien", category: "english", age_group: "12-16", position: 3,
    translations: {
      vi: {
        title: "Tiếng Anh Thiếu Niên",
        summary: "Ôn luyện KET, PET và định hướng IELTS, kết hợp kiến thức văn hóa và kỹ năng mềm.",
        description: "Môi trường học nhẹ nhàng, không áp lực, giúp học sinh 12–16 tuổi tự tin chinh phục các chứng chỉ Cambridge."
      }
    }
  },
  {
    slug: "ielts", category: "english", age_group: nil, position: 4,
    translations: {
      vi: {
        title: "IELTS",
        summary: "Lộ trình luyện thi IELTS cá nhân hóa, bài tập bám sát đề thi, giảng viên IELTS 7.5+.",
        description: "Học qua bài học dự án, có giờ học 1:1 trong lộ trình để theo sát tiến bộ của từng học viên."
      },
      en: {
        title: "IELTS",
        summary: "A personalised IELTS pathway with exam-focused practice and teachers holding IELTS 7.5+."
      }
    }
  },
  {
    slug: "aptis-esol", category: "english", age_group: nil, position: 5,
    translations: {
      vi: {
        title: "APTIS ESOL",
        summary: "Luyện thi chứng chỉ APTIS ESOL trình độ B1, B2, C1.",
        description: nil
      }
    }
  },
  {
    slug: "tieng-anh-giao-tiep", category: "english", age_group: nil, position: 6,
    translations: {
      vi: {
        title: "Tiếng Anh Giao Tiếp",
        summary: "Tự tin là một phần trong những buổi hội thoại cùng bạn bè quốc tế.",
        description: nil
      }
    }
  },
  {
    slug: "tieng-anh-doanh-nghiep", category: "english", age_group: nil, position: 7,
    translations: {
      vi: {
        title: "Tiếng Anh Doanh Nghiệp",
        summary: "Hữu ích cho các tổ chức muốn nâng cấp nhân sự và xây dựng văn hóa chuyên nghiệp.",
        description: nil
      }
    }
  },
  {
    slug: "tieng-trung-tre-em", category: "chinese", age_group: "4-12", position: 1,
    translations: {
      vi: {
        title: "Tiếng Trung Trẻ Em",
        summary: "Chương trình Smart Chinese cho trẻ 4–12 tuổi, chia cấp độ theo độ tuổi.",
        description: "Trẻ luyện nghe, nói, đọc, viết qua trò chơi, bài hát, kể chuyện và học liệu đa phương tiện."
      },
      "zh-Hans": {
        title: "少儿中文",
        summary: "Smart Chinese 课程，面向 4–12 岁儿童，按年龄分级教学。"
      },
      "zh-Hant": {
        title: "少兒中文",
        summary: "Smart Chinese 課程，面向 4–12 歲兒童，按年齡分級教學。"
      }
    }
  }
]

courses.each do |data|
  course = Course.find_or_initialize_by(slug: data[:slug])
  course.assign_attributes(data.except(:slug, :translations).merge(status: "published"))

  data[:translations].each do |locale, attributes|
    translation = course.translations.find { |item| item.locale == locale.to_s } ||
                  course.translations.build(locale: locale.to_s)
    translation.assign_attributes(attributes)
  end

  course.save!
end

puts "Courses: #{Course.count}, translations: #{CourseTranslation.count}"
