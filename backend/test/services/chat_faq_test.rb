require "test_helper"

class ChatFaqTest < ActiveSupport::TestCase
  setup do
    { "hotline" => "0909 911 922", "address" => "Lô BN2-LK28, Đồng Nai", "map_url" => "https://maps.example/astra", "email" => "info@astra.edu.vn" }
      .each { |key, value| Setting.create!(key: key, value: value) }

    @ielts = build_course("ielts", "english", vi: "IELTS", en: "IELTS", zh: "雅思", summary: "<p>Luyện thi <b>IELTS</b> 6.5+</p>")
    @ielts.schedules.build(start_date: Date.new(2027, 1, 5), schedule_text: "Tối 2-4-6", tuition_fee: 4_500_000)
    @ielts.schedules.build(start_date: Date.current - 1, schedule_text: "Lớp đã qua", tuition_fee: 1_000_000)
    @ielts.save!

    @kids = build_course("tieng-anh-thieu-nhi", "english", vi: "Tiếng Anh Thiếu Nhi", en: "English for Kids", age: "6-12")
    @kids.schedules.build(start_date: Date.new(2027, 2, 1), schedule_text: "Thứ 7, Chủ nhật", tuition_fee: nil)
    @kids.save!

    @computer = build_course("tin-hoc-thieu-nhi", "computer", vi: "Tin Học Trẻ Em", en: "Computing for Kids", zh: "少儿电脑课")
    @computer.save!

    @hidden = build_course("tieng-trung-hsk", "chinese", vi: "Tiếng Trung HSK", status: "hidden")
    @hidden.save!
  end

  test "normalizes Vietnamese accents and keeps Chinese characters" do
    assert_equal "hoc phi khoa ielts bao nhieu", ChatFaq.normalize("  Học phí khóa IELTS bao nhiêu?? ")
    assert_equal "dia chi o dau", ChatFaq.normalize("Địa chỉ ở đâu")
    assert_equal "学费多少钱", ChatFaq.normalize("学费多少钱？")
  end

  test "describes a named course with its upcoming classes and fees" do
    reply = faq("vi").reply("Học phí IELTS bao nhiêu vậy?")

    assert_includes reply, "IELTS"
    assert_includes reply, "Luyện thi IELTS 6.5+"
    assert_includes reply, "- 05/01/2027 · Tối 2-4-6 · 4.500.000 đ"
    assert_includes reply, "/khoa-hoc/ielts"
    assert_includes reply, "hotline 0909 911 922"
    assert_not_includes reply, "Lớp đã qua"
  end

  test "picks the most specific course and keeps the asked category" do
    reply = faq("vi").reply("tiếng anh thiếu nhi khi nào khai giảng")

    assert_includes reply, "Tiếng Anh Thiếu Nhi (độ tuổi 6-12)"
    assert_includes reply, "01/02/2027 · Thứ 7, Chủ nhật · học phí liên hệ"
    assert_not_includes reply, "Tin Học Trẻ Em"
  end

  test "matches a course from part of its name" do
    build_course("aptis-esol", "english", vi: "APTIS ESOL").save!
    build_course("aptis-esol-online", "english", vi: "APTIS ESOL B1/B2/C1 chỉ sau 12 buổi online").save!

    reply = faq("vi").reply("Khóa APTIS online học mấy buổi?")

    assert_includes reply, "APTIS ESOL B1/B2/C1 chỉ sau 12 buổi online"
    assert_includes reply, "Hiện chưa có lịch khai giảng mới."
    assert_includes reply, "/khoa-hoc/aptis-esol-online"
    assert_not_includes reply, "/khoa-hoc/aptis-esol\n"
  end

  test "suggests courses for the age a visitor mentions" do
    reply = faq("vi").reply("Con em 8 tuổi nên học gì?")

    assert_includes reply, "Các khóa phù hợp với bé 8 tuổi:"
    assert_includes reply, "- Tiếng Anh Thiếu Nhi (độ tuổi 6-12, khai giảng 01/02/2027)"
    assert_not_includes reply, "IELTS"

    assert_includes faq("zh-Hans").reply("孩子20岁"), "网站上暂时没有标明适合 20 岁的课程"
    assert_includes faq("zh-Hant").reply("孩子20歲"), "網站上目前沒有標明適合 20 歲的課程"
  end

  test "lists the courses of a category" do
    reply = faq("en").reply("Which English courses do you have?")

    assert_includes reply, "English courses at ASTRA:"
    assert_includes reply, "- IELTS (starts 05 Jan 2027)"
    assert_includes reply, "- English for Kids (ages 6-12, starts 01 Feb 2027)"
    assert_not_includes reply, "Computing"
  end

  test "does not reveal hidden courses" do
    reply = faq("vi").reply("Có khóa tiếng Trung HSK không?")

    assert_includes reply, "Hiện ASTRA chưa mở khóa Tiếng Trung nào trên website."
    assert_not_includes reply, "Tiếng Trung HSK"
  end

  test "lists every published course" do
    reply = faq("vi").reply("ASTRA có những khóa học nào?")

    assert_includes reply, "ASTRA hiện có các khóa học:"
    assert_includes reply, "Tiếng Anh:"
    assert_includes reply, "Tin học:"
    assert_includes reply, "- Tin Học Trẻ Em"
  end

  test "lists upcoming start dates across courses in date order" do
    reply = faq("zh-Hans").reply("最近什么时候开课？")

    assert_operator reply.index("2027年01月05日"), :<, reply.index("2027年02月01日")
    assert_includes reply, "雅思"
    assert_includes reply, "4,500,000 越南盾"

    assert_includes faq("zh-Hant").reply("最近什麼時候開課？"), "近期開課："
  end

  test "answers address and contact questions from settings" do
    reply = faq("vi").reply("Trung tâm ở đâu, số điện thoại là gì?")

    assert_includes reply, "Địa chỉ ASTRA: Lô BN2-LK28, Đồng Nai"
    assert_includes reply, "Bản đồ: https://maps.example/astra"
    assert_includes reply, "Hotline: 0909 911 922"
    assert_includes reply, "Email: info@astra.edu.vn"
  end

  test "points to the consultation form for registration" do
    assert_includes faq("en").reply("How do I register?"), "Free consultation"
  end

  test "greets and explains what it can answer" do
    assert_includes faq("vi").reply("Xin chào"), "Bạn có thể hỏi mình về khóa học"
  end

  test "falls back to a helpful message for unknown questions" do
    reply = faq("en").reply("What is the weather like today?")

    assert_includes reply, "I didn't quite get that."
    assert_includes reply, "hotline 0909 911 922"
  end

  test "does not mistake words that only contain a keyword" do
    assert_includes faq("en").reply("which"), "I didn't quite get that."
  end

  private

  def faq(locale)
    ChatFaq.new(locale: locale)
  end

  def build_course(slug, category, vi:, en: nil, zh: nil, summary: nil, age: nil, status: "published")
    course = Course.new(slug: slug, category: category, status: status, age_group: age)
    course.translations.build(locale: "vi", title: vi, summary: summary)
    course.translations.build(locale: "en", title: en) if en
    course.translations.build(locale: "zh-Hans", title: zh) if zh
    course
  end
end
