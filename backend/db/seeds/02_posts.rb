posts = [
  {
    slug: "joy-english-thang-9", post_type: "activity", published_at: "2025-08-24 09:00",
    translations: {
      vi: {
        title: "Joy English tháng 9",
        excerpt: "Giai đoạn từ 3 đến 6 tuổi là thời điểm vàng để trẻ làm quen với tiếng Anh."
      }
    }
  },
  {
    slug: "recap-tuan-1-smc-2024", post_type: "activity", published_at: "2025-08-20 09:00",
    translations: {
      vi: { title: "Recap tuần 1 SMC 2024" }
    }
  },
  {
    slug: "astra-tuyen-dung", post_type: "recruitment", published_at: "2025-08-24 10:00",
    translations: {
      vi: {
        title: "ASTRA tuyển dụng",
        excerpt: "Trung tâm Ngoại ngữ & Tin học ASTRA tuyển dụng."
      }
    }
  },
  {
    slug: "giao-vien-ban-ngu-toan-thoi-gian", post_type: "recruitment",
    translations: {
      vi: {
        title: "Giáo viên bản ngữ toàn thời gian",
        excerpt: "Chuẩn bị và giảng dạy các bài học mang tính giao tiếp cho trẻ em, thiếu niên và các chương trình khác theo tiêu chuẩn của Trung tâm Astra."
      },
      en: {
        title: "Full-time Native English Teacher",
        excerpt: "Prepare and teach communicative lessons for children, teenagers and other programmes to Astra's standards."
      }
    }
  },
  {
    slug: "tro-giang-lop-thieu-nhi", post_type: "recruitment",
    translations: {
      vi: {
        title: "Trợ giảng (Kids – lớp thiếu nhi)",
        excerpt: "Trở thành bạn đồng hành và hỗ trợ học viên trong việc học."
      }
    }
  },
  {
    slug: "giao-vien-ielts", post_type: "recruitment",
    translations: {
      vi: {
        title: "Giáo viên IELTS",
        excerpt: "Nắm bắt tâm lý lứa tuổi và có phương pháp dạy phù hợp cho từng trình độ khác nhau."
      }
    }
  }
]

posts.each do |data|
  post = Post.find_or_initialize_by(slug: data[:slug])
  post.assign_attributes(data.except(:slug, :translations, :published_at).merge(status: "published"))
  post.published_at = Time.zone.parse(data[:published_at]) if data[:published_at]

  data[:translations].each do |locale, attributes|
    translation = post.translations.find { |item| item.locale == locale.to_s } ||
                  post.translations.build(locale: locale.to_s)
    translation.assign_attributes(attributes)
  end

  post.save!
end

puts "Posts: #{Post.count}, translations: #{PostTranslation.count}"
