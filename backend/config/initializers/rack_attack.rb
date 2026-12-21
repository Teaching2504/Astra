class Rack::Attack
  Rack::Attack.cache.store = Rails.env.production? ? Rails.cache : ActiveSupport::Cache::MemoryStore.new

  throttle("api/ip", limit: 300, period: 5.minutes) do |request|
    request.ip if request.path.start_with?("/api/")
  end

  throttle("leads/ip", limit: 5, period: 10.minutes) do |request|
    request.ip if request.post? && request.path == "/api/v1/leads"
  end

  throttle("register/ip", limit: 5, period: 1.hour) do |request|
    request.ip if request.post? && request.path == "/api/v1/auth/register"
  end

  throttle("login/ip", limit: 10, period: 1.minute) do |request|
    request.ip if request.post? && request.path == "/api/v1/auth/login"
  end

  throttle("login/account", limit: 10, period: 15.minutes) do |request|
    if request.post? && request.path == "/api/v1/auth/login"
      login = Rack::Attack.json_field(request, "login").to_s.strip.downcase
      login.presence
    end
  end

  throttle("admin_login/ip", limit: 5, period: 1.minute) do |request|
    request.ip if request.post? && request.path == "/admin/login"
  end

  throttle("editor_uploads/ip", limit: 30, period: 1.minute) do |request|
    request.ip if request.post? && request.path == "/admin/editor_uploads"
  end

  throttle("chat/ip", limit: 10, period: 1.minute) do |request|
    request.ip if request.post? && request.path == "/api/v1/chat"
  end

  throttle("chat/ip/hour", limit: 60, period: 1.hour) do |request|
    request.ip if request.post? && request.path == "/api/v1/chat"
  end

  self.throttled_responder = lambda do |request|
    period = request.env.dig("rack.attack.match_data", :period).to_i
    body = { error: I18n.t("api.errors.too_many_requests", locale: Rack::Attack.request_locale(request)) }

    [ 429, { "content-type" => "application/json", "retry-after" => period.to_s }, [ body.to_json ] ]
  end

  def self.json_field(request, name)
    return unless request.media_type == "application/json"

    raw = request.body.read(4096).to_s
    request.body.rewind if request.body.respond_to?(:rewind)
    payload = JSON.parse(raw)
    payload[name] if payload.is_a?(Hash)
  rescue JSON::ParserError
    nil
  end

  def self.request_locale(request)
    locale = request.GET["locale"].presence || json_field(request, "locale")
    ApplicationRecord::LOCALES.include?(locale) ? locale : ApplicationRecord::DEFAULT_LOCALE
  end
end
