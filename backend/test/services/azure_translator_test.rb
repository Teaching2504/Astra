require "test_helper"

class AzureTranslatorTest < ActiveSupport::TestCase
  setup do
    @key = ENV["AZURE_TRANSLATOR_KEY"]
    ENV["AZURE_TRANSLATOR_KEY"] = "test-key"
  end

  teardown { ENV["AZURE_TRANSLATOR_KEY"] = @key }

  test "sends the texts and returns them in order" do
    sent = nil
    response = [ { translations: [ { text: "課程", to: "zh-Hant" } ] }, { translations: [ { text: "活動", to: "zh-Hant" } ] } ].to_json
    translator = translator_with { |uri, body| sent = [ uri, body ]; response }

    assert_equal %w[課程 活動], translator.translate([ "Khóa học", "Hoạt động" ], to: "zh-Hant", html: true)
    assert_equal({ "api-version" => "3.0", "from" => "vi", "to" => "zh-Hant", "textType" => "html" }, URI.decode_www_form(sent.first.query).to_h)
    assert_equal [ { "Text" => "Khóa học" }, { "Text" => "Hoạt động" } ], JSON.parse(sent.last)
  end

  test "rejects unexpected answers, long texts and a missing key" do
    assert_raises(AzureTranslator::Error) { translator_with { "{}" }.translate([ "a" ], to: "en") }
    assert_raises(AzureTranslator::Error) { translator_with { "[]" }.translate([ "a" ], to: "en") }
    assert_raises(AzureTranslator::Error) { AzureTranslator.new.translate([ "a" * 50_001 ], to: "en") }

    ENV["AZURE_TRANSLATOR_KEY"] = ""
    assert_raises(AzureTranslator::Error) { AzureTranslator.new.translate([ "a" ], to: "en") }
  end

  private

  def translator_with(&answer)
    AzureTranslator.new.tap { |translator| translator.define_singleton_method(:deliver) { |uri, body| answer.call(uri, body) } }
  end
end
