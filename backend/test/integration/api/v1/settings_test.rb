require "test_helper"

module Api
  module V1
    class SettingsTest < ActionDispatch::IntegrationTest
      test "returns all settings as a key-value object" do
        Setting.create!(key: "hotline", value: "0909 911 922")
        Setting.create!(key: "email", value: "info@astra.edu.vn")

        get "/api/v1/settings"

        assert_response :ok
        assert_equal({ "email" => "info@astra.edu.vn", "hotline" => "0909 911 922" }, response.parsed_body)
      end

      test "returns translated values and falls back to Vietnamese" do
        Setting.create!(key: "hotline", value: "0909 911 922")
        Setting.create!(key: "address", value: "Đồng Nai", translations_attributes: [ { locale: "zh-Hant", value: "同奈省" } ])

        get "/api/v1/settings", params: { locale: "zh-Hant" }
        assert_equal({ "address" => "同奈省", "hotline" => "0909 911 922" }, response.parsed_body)

        get "/api/v1/settings", params: { locale: "en" }
        assert_equal "Đồng Nai", response.parsed_body["address"]
      end

      test "returns an empty object when there are no settings" do
        get "/api/v1/settings"

        assert_equal({}, response.parsed_body)
      end

      test "validates setting keys" do
        Setting.create!(key: "hotline", value: "1")

        assert_not Setting.new(key: "Hot Line").valid?
        assert_not Setting.new(key: " HOTLINE ").valid?
        assert Setting.new(key: " Zalo_URL ").tap(&:valid?).key == "zalo_url"
      end
    end
  end
end
