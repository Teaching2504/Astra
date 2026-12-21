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
    slug: "aptis-esol-online", category: "english", age_group: nil, position: 6,
    translations: {
      vi: {
        title: "Chinh phục APTIS ESOL B1/B2/C1 chỉ sau 12 buổi online",
        summary: "Lộ trình độc quyền tại ASTRA Center cho người cần chứng chỉ tiếng Anh gấp để tốt nghiệp " \
                 "hoặc phục vụ công việc nhưng đang mất gốc.",
        description: "Cam kết đầu ra bằng văn bản, thưởng nóng tiền mặt khi đạt điểm cao. " \
                     "Đăng ký tư vấn để nhận báo giá chính xác cho lớp ghép của bạn."
      },
      en: {
        title: "APTIS ESOL B1/B2/C1 in just 12 online sessions",
        summary: "An exclusive ASTRA Center pathway for learners who need an English certificate quickly " \
                 "for graduation or work but are starting from scratch."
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
      }
    }
  }
]

RETIRED_COURSE_SLUGS = %w[tieng-anh-giao-tiep tieng-anh-doanh-nghiep].freeze

Course.where(slug: RETIRED_COURSE_SLUGS).find_each do |course|
  puts "Could not remove #{course.slug}: #{course.errors.full_messages.to_sentence}" unless course.destroy
end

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
