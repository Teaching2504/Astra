class Rack::Attack
  Rack::Attack.cache.store = Rails.env.production? ? Rails.cache : ActiveSupport::Cache::MemoryStore.new

  throttle("api/ip", limit: 300, period: 5.minutes) do |request|
    request.ip if request.path.start_with?("/api/")
  end

  throttle("leads/ip", limit: 5, period: 10.minutes) do |request|
    request.ip if request.post? && request.path == "/api/v1/leads"
  end

  throttle("admin_login/ip", limit: 5, period: 1.minute) do |request|
    request.ip if request.post? && request.path == "/admin/login"
  end

  throttle("chat/ip", limit: 10, period: 1.minute) do |request|
    request.ip if request.post? && request.path == "/api/v1/chat"
  end

  self.throttled_responder = lambda do |request|
    period = request.env.dig("rack.attack.match_data", :period).to_i
    body = { error: I18n.t("api.errors.too_many_requests", locale: Rack::Attack.request_locale(request)) }

    [ 429, { "content-type" => "application/json", "retry-after" => period.to_s }, [ body.to_json ] ]
  end

  def self.request_locale(request)
    locale = request.GET["locale"]
    if locale.blank? && request.media_type == "application/json"
      payload = JSON.parse(request.body.read(4096).to_s)
      locale = payload["locale"] if payload.is_a?(Hash)
    end

    ApplicationRecord::LOCALES.include?(locale) ? locale : ApplicationRecord::DEFAULT_LOCALE
  rescue JSON::ParserError
    ApplicationRecord::DEFAULT_LOCALE
  end
end
