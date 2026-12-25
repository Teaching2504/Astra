class ChatFaq
  MAX_COURSES = 8
  MAX_SCHEDULES = 5
  MIN_TOKEN_LENGTH = 4
  AGE_PATTERN = /(?<![a-z0-9])(\d{1,2}) ?(?:tuoi|years? old|yo|岁|歲)/

  INTENTS = {
    register: [ "dang ky", "ghi danh", "tu van", "register", "sign up", "enrol", "enroll", "consult", "报名", "咨询", "報名", "諮詢" ],
    address: [ "dia chi", "o dau", "cho nao", "duong nao", "ban do", "address", "where", "location", "map", "地址", "在哪", "地图", "地圖", "位置" ],
    contact: [ "hotline", "so dien thoai", "sdt", "lien he", "zalo", "email", "phone", "contact", "call", "电话", "联系", "热线", "電話", "聯絡", "聯繫", "熱線" ],
    schedule: [ "khai giang", "lich", "bat dau", "khi nao", "bao gio", "start", "schedule", "when", "next class", "opening", "开课", "开班", "什么时候", "时间", "课表", "開課", "開班", "什麼時候", "時間", "課表" ],
    fee: [ "hoc phi", "chi phi", "bao nhieu tien", "gia bao nhieu", "bang gia", "fee", "price", "cost", "tuition", "how much", "学费", "价格", "费用", "多少钱", "學費", "價格", "費用", "多少錢" ],
    courses: [ "khoa hoc", "khoa nao", "chuong trinh", "lop nao", "courses", "course", "program", "class", "课程", "課程", "有哪些", "班" ],
    greeting: [ "xin chao", "chao", "hello", "hi", "hey", "你好", "您好" ]
  }.freeze

  CATEGORIES = {
    "english" => [ "tieng anh", "anh van", "english", "英语", "英語", "英文" ],
    "chinese" => [ "tieng trung", "tieng hoa", "chinese", "mandarin", "hsk", "中文", "汉语", "华语", "漢語", "華語" ],
    "computer" => [ "tin hoc", "may tinh", "computer", "computing", "电脑", "计算机", "電腦", "資訊" ]
  }.freeze

  def self.normalize(text)
    text.to_s.unicode_normalize(:nfd).gsub(/\p{Mn}/, "").tr("đĐ", "dD").downcase.gsub(/[^\p{L}\p{N}]+/, " ").strip
  end

  def initialize(locale:)
    @locale = locale
  end

  def reply(message)
    @text = " #{self.class.normalize(message)} "
    intents = INTENTS.keys.select { |intent| mentions?(INTENTS[intent]) }
    categories = CATEGORIES.keys.select { |category| mentions?(CATEGORIES[category]) }
    courses = matched_courses(categories)

    age = @text[AGE_PATTERN, 1]&.to_i

    parts = []
    parts << courses_answer(courses) if courses.any?
    parts << age_answer(age, categories) if courses.empty? && age
    parts << category_answer(categories) if courses.empty? && !age && categories.any?
    parts << schedule_answer if courses.empty? && categories.empty? && intents.include?(:schedule)
    parts << fee_answer if courses.empty? && categories.empty? && intents.include?(:fee) && !intents.include?(:schedule)
    parts << all_courses_answer if parts.empty? && intents.include?(:courses)
    parts << address_answer if intents.include?(:address)
    parts << contact_answer if intents.include?(:contact)
    parts << t("register") if intents.include?(:register)
    parts << t("greeting") if parts.empty? && intents.include?(:greeting)
    parts.compact_blank!

    return [ t("unknown"), hotline_hint ].compact.join("\n\n") if parts.empty?

    parts << hotline_hint if (courses.any? || age || categories.any? || intents.intersect?(%i[schedule fee])) && !intents.include?(:contact)
    parts.compact.join("\n\n")
  end

  private

  def mentions?(keywords)
    keywords.any? { |keyword| phrase?(self.class.normalize(keyword)) }
  end

  def phrase?(phrase)
    return false if phrase.empty?
    return @text.include?(phrase) if phrase.match?(/\p{Han}/)

    @text.include?(" #{phrase} ")
  end

  def visible_courses
    @visible_courses ||= Course.visible.includes(:translations, :schedules).to_a
  end

  def matched_courses(categories)
    scored = visible_courses.filter_map do |course|
      phrase_score = course_phrases(course).select { |phrase| phrase?(phrase) }.map(&:length).max.to_i
      token_score = course_tokens(course).select { |token| phrase?(token) }.sum(&:length)
      score = [ phrase_score, token_score ].max
      [ course, score ] if score.positive?
    end
    scored.select! { |course, _| categories.include?(course.category) } if categories.any? && scored.any? { |course, _| categories.include?(course.category) }
    return [] if scored.empty?

    best = scored.map(&:last).max
    scored.select { |_, score| score == best }.map(&:first).first(MAX_COURSES)
  end

  def course_phrases(course)
    slug = course.slug.tr("-", " ")
    prefixes = CATEGORIES.fetch(course.category, []).map { |keyword| self.class.normalize(keyword) }
    short = prefixes.reduce(slug) { |phrase, prefix| phrase.delete_prefix("#{prefix} ") }
    titles = course.translations.map { |translation| self.class.normalize(translation.title) }

    ([ slug, short ] + titles).uniq.reject { |phrase| phrase.length < 3 || prefixes.include?(phrase) }
  end

  def course_tokens(course)
    generic = CATEGORIES.values.flatten.flat_map { |keyword| self.class.normalize(keyword).split }
    course.slug.split("-").uniq.reject { |token| token.length < MIN_TOKEN_LENGTH || generic.include?(token) }
  end

  def age_answer(age, categories)
    courses = visible_courses.select { |course| age_fits?(course.age_group, age) }
    courses.select! { |course| categories.include?(course.category) } if categories.any?
    return t("no_age", age: age) if courses.empty?

    [ t("age_intro", age: age), *courses.first(MAX_COURSES).map { |course| course_line(course) } ].join("\n")
  end

  def age_fits?(age_group, age)
    numbers = age_group.to_s.scan(/\d+/).map(&:to_i)
    return false if numbers.empty?
    return age >= numbers.first if numbers.one?

    age.between?(numbers.min, numbers.max)
  end

  def courses_answer(courses)
    courses.map { |course| course_card(course) }.join("\n\n")
  end

  def course_card(course)
    translation = course.translation_for(@locale)
    heading = translation.title
    heading += " (#{t('age', value: course.age_group)})" if course.age_group.present?
    lines = [ heading ]
    summary = plain(translation.summary)
    lines << summary.truncate(220) if summary.present?

    schedules = upcoming(course)
    if schedules.any?
      lines << t("upcoming_intro")
      schedules.each { |schedule| lines << "- #{date(schedule.start_date)} · #{schedule.localized_text(@locale)} · #{fee(schedule.tuition_fee)}" }
    else
      lines << t("no_upcoming")
    end
    lines << t("details", url: course_url(course))
    lines.join("\n")
  end

  def category_answer(categories)
    categories.map do |category|
      courses = visible_courses.select { |course| course.category == category }
      next t("no_category", category: t("categories.#{category}")) if courses.empty?

      [ t("category_intro", category: t("categories.#{category}")), *courses.first(MAX_COURSES).map { |course| course_line(course) } ].join("\n")
    end.join("\n\n")
  end

  def all_courses_answer
    return t("no_courses") if visible_courses.empty?

    groups = visible_courses.group_by(&:category).map do |category, courses|
      [ "#{t("categories.#{category}")}:", *courses.first(MAX_COURSES).map { |course| course_line(course) } ].join("\n")
    end
    [ t("courses_intro"), *groups ].join("\n\n")
  end

  def course_line(course)
    details = []
    details << t("age", value: course.age_group) if course.age_group.present?
    next_schedule = upcoming(course).first
    details << t("next_start", date: date(next_schedule.start_date)) if next_schedule
    line = "- #{course.translation_for(@locale).title}"
    details.any? ? "#{line} (#{details.join(', ')})" : line
  end

  def schedule_answer
    rows = visible_courses.flat_map { |course| upcoming(course).map { |schedule| [ course, schedule ] } }
                          .sort_by { |_, schedule| schedule.start_date }.first(MAX_SCHEDULES)
    return t("no_upcoming") if rows.empty?

    lines = rows.map do |course, schedule|
      "- #{date(schedule.start_date)} · #{course.translation_for(@locale).title} · #{schedule.localized_text(@locale)} · #{fee(schedule.tuition_fee)}"
    end
    [ t("upcoming_intro"), *lines ].join("\n")
  end

  def fee_answer
    rows = visible_courses.filter_map do |course|
      fees = upcoming(course).filter_map(&:tuition_fee)
      "- #{course.translation_for(@locale).title}: #{t('fee_from', fee: fee(fees.min))}" if fees.any?
    end
    return t("fee_unknown_all") if rows.empty?

    [ t("fees_intro"), *rows.first(MAX_COURSES) ].join("\n")
  end

  def address_answer
    lines = []
    lines << t("address", value: settings["address"]) if settings["address"].present?
    lines << t("map", value: settings["map_url"]) if settings["map_url"].present?
    lines.join("\n").presence
  end

  def contact_answer
    lines = %w[hotline email zalo_url].filter_map do |key|
      t("contact.#{key}", value: settings[key]) if settings[key].present?
    end
    lines.join("\n").presence
  end

  def hotline_hint
    settings["hotline"].present? ? t("hotline_hint", hotline: settings["hotline"]) : nil
  end

  def upcoming(course)
    course.schedules.select { |schedule| schedule.open? && schedule.start_date >= Date.current }
          .sort_by { |schedule| [ schedule.start_date, schedule.id.to_i ] }.first(MAX_SCHEDULES)
  end

  def settings
    @settings ||= Setting.to_h(@locale)
  end

  def course_url(course)
    "#{ENV.fetch('FRONTEND_URL', '').chomp('/')}/khoa-hoc/#{course.slug}"
  end

  def date(value)
    value.strftime(t("date_format"))
  end

  def fee(amount)
    return t("fee_unknown") if amount.nil?

    t("currency", amount: amount.to_fs(:delimited, delimiter: t("delimiter")))
  end

  def plain(text)
    ActionController::Base.helpers.strip_tags(text.to_s).gsub(/\s+/, " ").strip
  end

  def t(key, **options)
    I18n.t(key, scope: "api.chat.faq", locale: @locale, **options)
  end
end
