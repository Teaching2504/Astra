require "net/http"

class AzureTranslator
  ENDPOINT = "https://api.cognitive.microsofttranslator.com/translate".freeze
  MAX_CHARACTERS = 50_000

  class Error < StandardError; end
  class TemporaryError < Error; end

  def self.configured?
    ENV["AZURE_TRANSLATOR_KEY"].present?
  end

  def translate(texts, to:, html: false)
    raise Error, "missing_key" unless self.class.configured?
    return [] if texts.empty?
    raise Error, "text_too_long" if texts.sum(&:length) > MAX_CHARACTERS

    uri = URI(ENDPOINT)
    uri.query = URI.encode_www_form("api-version" => "3.0", "from" => "vi", "to" => to, "textType" => html ? "html" : "plain")
    parse(deliver(uri, texts.map { |text| { Text: text } }.to_json), texts.size)
  end

  private

  def deliver(uri, body)
    response = Net::HTTP.start(uri.host, uri.port, use_ssl: true, open_timeout: 10, read_timeout: 30) do |http|
      http.post(uri.request_uri, body, headers)
    end
    return response.body if response.is_a?(Net::HTTPSuccess)

    temporary = response.code.to_i == 429 || response.code.to_i >= 500
    raise temporary ? TemporaryError : Error, "http_#{response.code}"
  rescue Timeout::Error, SocketError, SystemCallError, OpenSSL::SSL::SSLError, EOFError => e
    raise TemporaryError, e.class.name
  end

  def headers
    {
      "Content-Type" => "application/json; charset=UTF-8",
      "Ocp-Apim-Subscription-Key" => ENV["AZURE_TRANSLATOR_KEY"],
      "Ocp-Apim-Subscription-Region" => ENV["AZURE_TRANSLATOR_REGION"].presence
    }.compact
  end

  def parse(body, size)
    results = JSON.parse(body.dup.force_encoding(Encoding::UTF_8)).map { |item| item.fetch("translations").first.fetch("text") }
    raise Error, "unexpected_response" unless results.size == size

    results
  rescue JSON::ParserError, KeyError, NoMethodError
    raise Error, "unexpected_response"
  end
end
