require "test_helper"

module Api
  module V1
    class CoursesTest < ActionDispatch::IntegrationTest
      setup do
        create_course("ielts", "english", 1, { vi: "IELTS Cấp Tốc", en: "Intensive IELTS" })
        create_course("tieng-anh-giao-tiep", "english", 2, { vi: "Tiếng Anh Giao Tiếp" })
        create_course("tieng-trung-tre-em", "chinese", 1, { vi: "Tiếng Trung Trẻ Em", "zh-Hans": "少儿中文" })
        create_course("ban-nhap", "english", 3, { vi: "Bản nháp" }, status: "draft")
        create_course("da-an", "english", 4, { vi: "Đã ẩn" }, status: "hidden")
      end

      test "lists only published courses in display order" do
        get "/api/v1/courses"

        assert_response :ok
        body = response.parsed_body
        assert_equal 3, body["count"]
        assert_equal 1, body["page"]
        assert_equal 8, body["per_page"]
        assert_equal %w[ielts tieng-trung-tre-em tieng-anh-giao-tiep], body["results"].pluck("slug")
      end

      test "returns course fields with an absolute cover image url" do
        get "/api/v1/courses"

        course = response.parsed_body["results"].first
        assert_equal %w[age_group category cover_image id locale position slug summary title], course.keys.sort
        assert_equal "http://www.example.com/images/ielts.jpg", course["cover_image"]
      end

      test "filters by category" do
        get "/api/v1/courses", params: { category: "chinese" }

        assert_equal %w[tieng-trung-tre-em], response.parsed_body["results"].pluck("slug")
      end

      test "filters computer courses" do
        create_course("tin-hoc-van-phong", "computer", 1, { vi: "Tin học văn phòng" })

        get "/api/v1/courses", params: { category: "computer" }

        assert_response :ok
        assert_equal %w[tin-hoc-van-phong], response.parsed_body["results"].pluck("slug")
      end

      test "searches titles ignoring case and Vietnamese accents" do
        get "/api/v1/courses", params: { q: "GIAO tiep" }

        assert_equal %w[tieng-anh-giao-tiep], response.parsed_body["results"].pluck("slug")
      end

      test "search does not return hidden courses" do
        get "/api/v1/courses", params: { q: "Đã ẩn" }

        assert_equal 0, response.parsed_body["count"]
      end

      test "returns the requested locale and falls back to vi" do
        get "/api/v1/courses", params: { locale: "en" }

        results = response.parsed_body["results"].index_by { |course| course["slug"] }
        assert_equal [ "en", "Intensive IELTS" ], results["ielts"].values_at("locale", "title")
        assert_equal [ "vi", "Tiếng Anh Giao Tiếp" ], results["tieng-anh-giao-tiep"].values_at("locale", "title")
      end

      test "paginates 8 courses per page" do
        7.times { |index| create_course("khoa-#{index}", "english", 10 + index, { vi: "Khóa #{index}" }) }

        get "/api/v1/courses", params: { page: 2 }

        body = response.parsed_body
        assert_equal 10, body["count"]
        assert_equal 2, body["page"]
        assert_equal %w[khoa-5 khoa-6], body["results"].pluck("slug")
      end

      test "returns an empty list after the last page" do
        get "/api/v1/courses", params: { page: 5 }

        assert_response :ok
        assert_empty response.parsed_body["results"]
      end

      test "rejects invalid parameters with 400" do
        [ { locale: "fr" }, { category: "japanese" }, { page: "abc" }, { page: "0" }, { page: "-1" } ].each do |params|
          get "/api/v1/courses", params: params

          assert_response :bad_request, params.inspect
          assert response.parsed_body["error"].present?
        end
      end

      test "shows a published course with description and available locales" do
        get "/api/v1/courses/ielts", params: { locale: "en" }

        assert_response :ok
        body = response.parsed_body
        assert_equal "Intensive IELTS", body["title"]
        assert_equal "Chi tiết Intensive IELTS", body["description"]
        assert_equal %w[en vi], body["available_locales"]
        assert_nil body["banner_image"]
        assert_nil body["intro_image"]
        assert_equal [], body["gallery"]
      end

      test "returns the intro title of the requested locale" do
        Course.find_by!(slug: "ielts").translations.find_by!(locale: "en").update!(intro_title: "Maximize your potential")

        get "/api/v1/courses/ielts", params: { locale: "en" }

        assert_equal "Maximize your potential", response.parsed_body["intro_title"]
      end

      test "returns 404 for draft, hidden and unknown courses" do
        %w[ban-nhap da-an khong-co].each do |slug|
          get "/api/v1/courses/#{slug}"

          assert_response :not_found, slug
          assert_equal "Không tìm thấy nội dung bạn yêu cầu.", response.parsed_body["error"]
        end
      end

      test "returns the error message in the requested locale" do
        get "/api/v1/courses/khong-co", params: { locale: "zh-Hans" }

        assert_equal "未找到您要的内容。", response.parsed_body["error"]

        get "/api/v1/courses/khong-co", params: { locale: "zh-Hant" }

        assert_equal "找不到您要的內容。", response.parsed_body["error"]
      end

      test "returns json 404 for unknown api paths" do
        get "/api/v1/khong-ton-tai"

        assert_response :not_found
        assert response.parsed_body["error"].present?
      end

      test "allows cors only from configured origins" do
        get "/api/v1/courses", headers: { "Origin" => "http://localhost:5173" }
        assert_equal "http://localhost:5173", response.headers["Access-Control-Allow-Origin"]

        get "/api/v1/courses", headers: { "Origin" => "https://evil.example" }
        assert_nil response.headers["Access-Control-Allow-Origin"]
      end

      private

      def create_course(slug, category, position, titles, status: "published")
        course = Course.new(slug: slug, category: category, position: position, status: status, cover_image: "/images/#{slug}.jpg")
        titles.each do |locale, title|
          course.translations.build(locale: locale.to_s, title: title, summary: "Tóm tắt #{title}", description: "Chi tiết #{title}")
        end
        course.save!
      end
    end
  end
end
