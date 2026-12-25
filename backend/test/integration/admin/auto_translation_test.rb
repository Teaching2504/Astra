require_relative "admin_test_case"

class AdminAutoTranslationTest < AdminTestCase
  include ActiveJob::TestHelper

  class FakeClient
    attr_accessor :error
    attr_reader :calls

    def initialize
      @calls = []
    end

    def translate(texts, to:, html: false)
      raise error if error

      @calls << [ to, html, texts ]
      texts.map { |text| "#{to}:#{text}" }
    end
  end

  setup do
    sign_in @admin
    @key = ENV["AZURE_TRANSLATOR_KEY"]
    ENV["AZURE_TRANSLATOR_KEY"] = "test-key"
    ContentTranslator.client = @client = FakeClient.new
  end

  teardown do
    ENV["AZURE_TRANSLATOR_KEY"] = @key
    ContentTranslator.client = nil
  end

  test "translates a new post into every missing language" do
    perform_enqueued_jobs do
      post "/admin/posts", params: { post: { slug: "bai-moi", post_type: "event", status: "published", translations_attributes: {
        "0" => { locale: "vi", title: "Bài mới", excerpt: "Tóm tắt", body: "<p>Nội dung</p>" },
        "1" => { locale: "en", title: "My own title" }
      } } }
    end

    translations = Post.find_by!(slug: "bai-moi").translations.index_by(&:locale)
    assert_equal %w[en vi zh-Hans zh-Hant], translations.keys.sort
    assert_equal "My own title", translations["en"].title
    assert_equal "en:Tóm tắt", translations["en"].excerpt
    assert_equal "zh-Hant:<p>Nội dung</p>", translations["zh-Hant"].body
    assert_includes @client.calls, [ "zh-Hans", true, [ "<p>Nội dung</p>" ] ]
  end

  test "keeps the saved course when the translation service fails" do
    @client.error = AzureTranslator::Error.new("http_401")
    course = create_course("ielts")

    perform_enqueued_jobs { patch "/admin/courses/#{course.id}", params: { course: { position: 4 } } }

    assert_equal 4, course.reload.position
    assert_equal %w[vi], course.translations.map(&:locale)
    get "/admin/courses/#{course.id}"
    assert_includes response.body, "Còn thiếu nội dung: en, zh-Hans, zh-Hant"
  end

  test "retranslates everything from Vietnamese on request" do
    course = create_course("ielts")
    course.translations.create!(locale: "en", title: "Old")

    get "/admin/courses/#{course.id}"
    assert_select "a[href='/admin/courses/#{course.id}/retranslate']"
    perform_enqueued_jobs { put "/admin/courses/#{course.id}/retranslate" }

    assert_equal "en:Khóa ielts", course.translations.find_by!(locale: "en").title
  end

  test "does nothing without a key" do
    ENV["AZURE_TRANSLATOR_KEY"] = ""
    course = create_course("ielts")

    assert_no_enqueued_jobs(only: TranslateContentJob) do
      patch "/admin/courses/#{course.id}", params: { course: { position: 4 } }
      put "/admin/courses/#{course.id}/retranslate"
    end
    assert_equal "Chưa có khóa AZURE_TRANSLATOR_KEY nên chưa tự dịch được.", flash[:alert]
  end
end
