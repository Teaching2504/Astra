require "test_helper"

class GeminiTranslatorTest < ActiveSupport::TestCase
  setup do
    @key = ENV["GEMINI_API_KEY"]
    ENV["GEMINI_API_KEY"] = "test-key"
  end

  teardown { ENV["GEMINI_API_KEY"] = @key }

  test "sends the texts as JSON and returns them by field" do
    sent = nil
    texts = { "title" => "Khóa học", "body" => '<p><a href="/a?b=1&amp;c=2">Xem</a></p>' }
    answer = { "title" => "課程", "body" => '<p><a href="/a?b=1&amp;c=2">查看</a></p>' }
    translator = translator_with { |body| sent = JSON.parse(body); reply(answer.to_json) }

    assert_equal answer, translator.translate(texts, to: "zh-Hant")
    assert_equal texts, JSON.parse(sent.dig("contents", 0, "parts", 0, "text"))
    assert_includes sent.dig("contents", 0, "parts", 0, "text"), "<p><a href="
    assert_includes sent.dig("systemInstruction", "parts", 0, "text"), "Traditional Chinese"
    assert_equal %w[title body], sent.dig("generationConfig", "responseJsonSchema", "required")
  end

  test "rejects incomplete, cut off or altered answers" do
    text = { "title" => '<img src="/a.png">' }
    [ "{}", reply("{}"), reply("not json"), reply({ title: "" }.to_json), reply({ title: '<img src="/b.png">' }.to_json),
      reply({ title: '<img src="/a.png">' }.to_json, finish: "MAX_TOKENS"), { promptFeedback: { blockReason: "SAFETY" } }.to_json ].each do |body|
      assert_raises(GeminiTranslator::Error, body) { translator_with { body }.translate(text, to: "en") }
    end
  end

  test "rejects long texts and a missing key" do
    assert_raises(GeminiTranslator::Error) { GeminiTranslator.new.translate({ "title" => "a" * 50_001 }, to: "en") }
    ENV["GEMINI_API_KEY"] = ""
    assert_raises(GeminiTranslator::Error) { GeminiTranslator.new.translate({ "title" => "a" }, to: "en") }
  end

  test "tells an exhausted quota apart from other errors" do
    {
      [ 429, "GenerateRequestsPerDayPerProjectPerModel-FreeTier" ] => GeminiTranslator::QuotaExceeded,
      [ 429, "" ] => GeminiTranslator::QuotaExceeded,
      [ 429, "GenerateRequestsPerMinutePerProjectPerModel-FreeTier" ] => GeminiTranslator::TemporaryError,
      [ 503, "" ] => GeminiTranslator::TemporaryError,
      [ 400, "" ] => GeminiTranslator::Error
    }.each { |arguments, type| assert_instance_of type, GeminiTranslator.new.send(:error_for, *arguments) }
  end

  private

  def reply(text, finish: "STOP")
    { candidates: [ { finishReason: finish, content: { parts: [ { text: "thinking", thought: true }, { text: text } ] } } ] }.to_json
  end

  def translator_with(&answer)
    GeminiTranslator.new.tap { |translator| translator.define_singleton_method(:deliver) { |body| answer.call(body) } }
  end
end
