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
