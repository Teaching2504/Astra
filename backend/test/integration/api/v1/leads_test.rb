require "test_helper"

module Api
  module V1
    class LeadsTest < ActionDispatch::IntegrationTest
      setup do
        Rack::Attack.reset!
        @ielts = Course.new(slug: "ielts", category: "english", status: "published")
        @ielts.translations.build(locale: "vi", title: "IELTS")
        @ielts.save!
      end

      test "creates a lead and returns 201" do
        assert_difference "Lead.count", 1 do
          post_lead(full_name: "  Nguyễn   Văn An ", phone: "0909 911.922", email: " An@Example.COM ", course_id: @ielts.id, message: "Tư vấn lớp tối", locale: "en")
        end

        assert_response :created
        assert_equal "Thank you! ASTRA will contact you as soon as possible.", response.parsed_body["message"]

        lead = Lead.last
        assert_equal [ "Nguyễn Văn An", "0909911922", "an@example.com", @ielts, "en", "form", "pending" ],
                     [ lead.full_name, lead.phone, lead.email, lead.course, lead.locale, lead.source, lead.status ]
      end

      test "accepts a lead without email, course and message" do
        post_lead(full_name: "Trần Bình", phone: "+84909911922")

        assert_response :created
        assert_equal "vi", Lead.last.locale
      end

      test "rejects invalid data with 400 and field messages in the chosen language" do
        assert_no_difference "Lead.count" do
          post_lead(full_name: "A", phone: "12345", email: "khong-phai-email", message: "x" * 1001, locale: "vi")
        end

        assert_response :bad_request
        body = response.parsed_body
        assert_equal "Vui lòng kiểm tra lại thông tin.", body["error"]
        assert_equal %w[email full_name message phone], body["fields"].keys.sort
        assert_equal "Vui lòng nhập số điện thoại Việt Nam hợp lệ.", body["fields"]["phone"]
      end

      test "rejects a hidden or unknown course" do
        @ielts.update!(status: "hidden")

        [ @ielts.id, 999_999 ].each do |course_id|
          post_lead(full_name: "Trần Bình", phone: "0909911922", course_id: course_id)

          assert_response :bad_request
          assert_equal %w[course], response.parsed_body["fields"].keys
        end
      end

      test "ignores fields that clients must not set" do
        post_lead(full_name: "Trần Bình", phone: "0909911922", status: "enrolled")

        assert_equal [ "pending", "form" ], [ Lead.last.status, Lead.last.source ]
      end

      test "records leads sent from the chatbot and treats unknown sources as the form" do
        post_lead(full_name: "Trần Bình", phone: "0909911922", source: "chatbot")
        assert_equal "chatbot", Lead.last.source

        post_lead(full_name: "Trần Bình", phone: "0909911922", source: "admin")
        assert_equal "form", Lead.last.source
      end

      test "pretends success but stores nothing when the honeypot is filled" do
        assert_no_difference "Lead.count" do
          post_lead(full_name: "Bot", phone: "0909911922", website: "http://spam.example")
        end

        assert_response :created
      end

      test "returns json 400 for malformed json or invalid encoding" do
        [ "không phải json", "{\"full_name\":\"Kh\xE1ch\",\"phone\":\"0909911922\"}".b ].each do |payload|
          post "/api/v1/leads", params: payload, headers: { "Content-Type" => "application/json" }

          assert_response :bad_request
          assert_equal "Dữ liệu gửi lên không hợp lệ.", response.parsed_body["error"]
        end
      end

      test "rejects an unsupported locale" do
        post_lead(full_name: "Trần Bình", phone: "0909911922", locale: "fr")

        assert_response :bad_request
      end

      test "limits each IP to 5 leads per 10 minutes" do
        5.times do |index|
          post_lead(full_name: "Khách #{index}", phone: "0909911922")
          assert_response :created
        end

        post_lead(full_name: "Khách 6", phone: "0909911922", locale: "zh-Hans")

        assert_response :too_many_requests
        assert_equal "请求过于频繁，请稍后再试。", response.parsed_body["error"]
        assert_equal "600", response.headers["retry-after"]
        assert_equal 5, Lead.count
      end

      test "deleting a course keeps its leads" do
        lead = Lead.create!(full_name: "Trần Bình", phone: "0909911922", course: @ielts)

        @ielts.destroy!

        assert_nil lead.reload.course_id
      end

      private

      def post_lead(attributes)
        post "/api/v1/leads", params: attributes.to_json, headers: { "Content-Type" => "application/json" }
      end
    end
  end
end
