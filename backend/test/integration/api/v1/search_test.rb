require "test_helper"

module Api
  module V1
    class SearchTest < ActionDispatch::IntegrationTest
      setup do
        create_course("ielts", "IELTS Cấp Tốc", "published")
        create_course("ielts-an", "IELTS Ẩn", "hidden")
        create_post("giao-vien-ielts", "Giáo viên IELTS", "published")
        create_post("ielts-nhap", "IELTS nháp", "draft")
        create_post("hoi-thao", "Hội thảo du học", "published")
      end

      test "returns visible courses and posts matching the keyword" do
        get "/api/v1/search", params: { q: "ielts" }

        assert_response :ok
        body = response.parsed_body
        assert_equal "ielts", body["query"]
        assert_equal [ 1, %w[ielts] ], [ body["courses"]["count"], body["courses"]["results"].pluck("slug") ]
        assert_equal [ 1, %w[giao-vien-ielts] ], [ body["posts"]["count"], body["posts"]["results"].pluck("slug") ]
      end

      test "limits each group to 5 results but reports the full count" do
        6.times { |index| create_post("ielts-#{index}", "Tin IELTS #{index}", "published") }

        get "/api/v1/search", params: { q: "ielts" }

        posts = response.parsed_body["posts"]
        assert_equal 7, posts["count"]
        assert_equal 5, posts["results"].size
      end

      test "returns empty groups when nothing matches" do
        get "/api/v1/search", params: { q: "tiếng nhật" }

        body = response.parsed_body
        assert_equal [ 0, 0 ], [ body["courses"]["count"], body["posts"]["count"] ]
      end

      test "requires a keyword" do
        get "/api/v1/search", params: { q: "   ", locale: "vi" }

        assert_response :bad_request
        assert_equal "Vui lòng nhập từ khóa tìm kiếm.", response.parsed_body["error"]
      end

      private

      def create_course(slug, title, status)
        course = Course.new(slug: slug, category: "english", status: status)
        course.translations.build(locale: "vi", title: title)
        course.save!
      end

      def create_post(slug, title, status)
        post = Post.new(slug: slug, post_type: "activity", status: status)
        post.translations.build(locale: "vi", title: title)
        post.save!
      end
    end
  end
end
