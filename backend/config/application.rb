require_relative "boot"

require "rails/all"

Bundler.require(*Rails.groups)

module Backend
  class Application < Rails::Application
    config.load_defaults 8.1

    config.autoload_lib(ignore: %w[assets tasks])

    config.time_zone = "Asia/Ho_Chi_Minh"

    config.i18n.available_locales = [ :vi, :en, :"zh-Hans", :"zh-Hant" ]
    config.i18n.default_locale = :vi
  end
end
