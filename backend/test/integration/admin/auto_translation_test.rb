require_relative "admin_test_case"

class AdminAutoTranslationTest < AdminTestCase
  include ActiveJob::TestHelper

  class FakeClient
    attr_accessor :error, :fail_on
    attr_reader :calls

    def initialize
      @calls = []
    end

    def translate(texts, to:)
      raise error if error && (fail_on.nil? || fail_on == to)

      @calls << [ to, texts ]
      texts.transform_values { |text| "#{to}:#{text}" }
    end
  end

  setup do
    sign_in @admin
    @key = ENV["GEMINI_API_KEY"]
    ENV["GEMINI_API_KEY"] = "test-key"
    ContentTranslator.client = @client = FakeClient.new
  end

  teardown do
    ENV["GEMINI_API_KEY"] = @key
    ContentTranslator.client = nil
  end

  test "translates a new post into every missing language when AI is chosen" do
    post "/admin/posts", params: { post: { slug: "bai-moi", post_type: "event", status: "published", translation_mode: "ai", translations_attributes: {
      "0" => { locale: "vi", title: "Bài mới", excerpt: "Tóm tắt", body: "<p>Nội dung</p>" },
      "1" => { locale: "en", title: "My own title" }
    } } }

    created = Post.find_by!(slug: "bai-moi")
    assert_redirected_to "/admin/posts/#{created.id}"
    assert_includes flash[:notice], "nhờ AI dịch xong"
    translations = created.translations.index_by(&:locale)
    assert_equal %w[en vi zh-Hans zh-Hant], translations.keys.sort
    assert_equal "My own title", translations["en"].title
    assert_equal "en:Tóm tắt", translations["en"].excerpt
    assert_equal "zh-Hant:<p>Nội dung</p>", translations["zh-Hant"].body
    assert_includes @client.calls, [ "en", { "excerpt" => "Tóm tắt", "body" => "<p>Nội dung</p>" } ]
    assert_equal 3, @client.calls.size
  end

  test "never calls the service when translations are typed by hand" do
    post "/admin/posts", params: { post: { slug: "tu-nhap", post_type: "event", status: "published", translation_mode: "manual", translations_attributes: {
      "0" => { locale: "vi", title: "Tự nhập" },
      "1" => { locale: "en", title: "By hand" },
      "2" => { locale: "zh-Hans", title: "", excerpt: "", body: "" },
      "3" => { locale: "zh-Hant", title: "", excerpt: "", body: "" }
    } } }

    created = Post.find_by!(slug: "tu-nhap")
    assert_redirected_to "/admin/posts/#{created.id}"
    assert_equal %w[en vi], created.translations.map(&:locale).sort
    assert_empty @client.calls
  end

  test "asks the admin to type by hand when the free quota runs out" do
    @client.error = GeminiTranslator::QuotaExceeded.new("quota_exceeded")

    post "/admin/courses", params: { course: { slug: "het-luot", category: "english", status: "draft", position: 0, translation_mode: "ai",
                                               translations_attributes: { "0" => { locale: "vi", title: "Hết lượt" } } } }

    course = Course.find_by!(slug: "het-luot")
    assert_equal "/admin/courses/#{course.id}/edit?translation_mode=manual", URI(response.location).request_uri
    follow_redirect!
    assert_includes response.body, "đã hết lượt dịch AI miễn phí"
    assert_includes response.body, "Tiếng Anh, Tiếng Trung (Giản thể), Tiếng Trung (Phồn thể)"
    assert_select "input[type=radio][value=manual][checked]"
    assert_select "[data-translation-locale][data-missing=true]", 3
  end

  test "keeps finished languages and names only the remaining ones" do
    @client.error = GeminiTranslator::QuotaExceeded.new("quota_exceeded")
    @client.fail_on = "zh-Hant"
    course = create_course("ielts")

    patch "/admin/courses/#{course.id}", params: { course: { translation_mode: "ai" } }

    assert_equal %w[en vi zh-Hans], course.reload.translations.map(&:locale).sort
    assert_includes flash[:alert], "tự nhập: Tiếng Trung (Phồn thể)."
  end

  test "retranslates only the Vietnamese fields that changed" do
    course = create_course("ielts")
    source = course.translations.first
    source.update!(summary: "Cũ")
    ContentTranslator::TARGET_LOCALES.each { |locale| course.translations.create!(locale: locale, title: "Hand", summary: "Old") }

    patch "/admin/courses/#{course.id}", params: { course: { translation_mode: "ai", translations_attributes: {
      "0" => { id: source.id, locale: "vi", title: source.title, summary: "Mới" }
    } } }

    english = course.translations.find_by!(locale: "en")
    assert_equal [ "Hand", "en:Mới" ], [ english.title, english.summary ]
  end

  test "removes a translation whose fields were all cleared but keeps untouched ones" do
    course = create_course("ielts")
    english = course.translations.create!(locale: "en", title: "English")
    chinese = course.translations.create!(locale: "zh-Hans", title: "中文")

    patch "/admin/courses/#{course.id}", params: { course: { translation_mode: "manual", translations_attributes: {
      "1" => { id: english.id, locale: "en", title: "", summary: "", intro_title: "", description: "" },
      "2" => { id: chinese.id }
    } } }

    assert_equal %w[vi zh-Hans], course.reload.translations.map(&:locale).sort
  end

  test "retries in the background when the service is busy" do
    @client.error = GeminiTranslator::TemporaryError.new("http_503")
    course = create_course("ielts")

    assert_enqueued_with(job: TranslateContentJob) { patch "/admin/courses/#{course.id}", params: { course: { translation_mode: "ai" } } }
    assert_redirected_to "/admin/courses/#{course.id}"
    assert_includes flash[:alert], "tự thử lại"

    @client.error = nil
    perform_enqueued_jobs
    assert_equal 4, course.reload.translations.size
  end

  test "keeps the saved course when the translation service fails" do
    @client.error = GeminiTranslator::Error.new("http_401")
    course = create_course("ielts")

    patch "/admin/courses/#{course.id}", params: { course: { position: 4, translation_mode: "ai" } }

    assert_equal 4, course.reload.position
    assert_equal %w[vi], course.translations.map(&:locale)
    assert_includes flash[:alert], "AI chưa dịch được"
    get "/admin/courses/#{course.id}"
    assert_includes response.body, "Còn thiếu nội dung: Tiếng Anh, Tiếng Trung (Giản thể), Tiếng Trung (Phồn thể)"
  end

  test "shows one section per language and suggests AI for new content" do
    get "/admin/posts/new"

    assert_equal %w[vi en zh-Hans zh-Hant], css_select("[data-translation-locale]").map { |panel| panel["data-translation-locale"] }
    assert_select "[data-translation-locale] textarea[data-rich-editor]", 4
    assert_select "input[type=radio][value=ai][checked]"
  end

  test "marks the title as required in every language" do
    %w[courses posts].each do |path|
      get "/admin/#{path}/new"

      assert_select "[data-translation-locale] li[id$=_title_input].required label abbr, [data-translation-locale] li[id$=_title_input].required label .required", 4, path
    end
  end

  test "retranslates everything from Vietnamese on request" do
    course = create_course("ielts")
    course.translations.create!(locale: "en", title: "Old")

    get "/admin/courses/#{course.id}"
    assert_select "a[href='/admin/courses/#{course.id}/retranslate']"
    put "/admin/courses/#{course.id}/retranslate"

    assert_redirected_to "/admin/courses/#{course.id}"
    assert_equal "en:Khóa ielts", course.translations.find_by!(locale: "en").title
  end

  test "turns the AI option off without a key" do
    ENV["GEMINI_API_KEY"] = ""
    course = create_course("ielts")

    get "/admin/courses/#{course.id}/edit"
    assert_select "input[type=radio][value=ai][disabled]"
    assert_select "input[type=radio][value=manual][checked]"

    patch "/admin/courses/#{course.id}", params: { course: { translation_mode: "ai" } }
    assert_includes flash[:alert], "Chưa có khóa GEMINI_API_KEY"
    put "/admin/courses/#{course.id}/retranslate"
    assert_includes flash[:alert], "Chưa có khóa GEMINI_API_KEY"
    assert_empty @client.calls
  end
end
