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
