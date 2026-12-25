require "test_helper"

module Api
  module V1
    class PostsTest < ActionDispatch::IntegrationTest
      setup do
        create_post("joy-english", "activity", 3.days.ago, { vi: "Joy English tháng 9", en: "Joy English in September" })
        create_post("giao-vien-ielts", "recruitment", 1.day.ago, { vi: "Giáo viên IELTS" }, body: "Yêu cầu chứng chỉ IELTS 7.5")
        create_post("hoi-thao", "event", 2.days.ago, { vi: "Hội thảo du học" })
        create_post("ban-nhap", "event", nil, { vi: "Bản nháp" }, status: "draft")
        create_post("hen-gio", "event", 2.days.from_now, { vi: "Hẹn giờ" })
      end

      test "lists visible posts newest first" do
        get "/api/v1/posts"

        assert_response :ok
        body = response.parsed_body
        assert_equal 3, body["count"]
        assert_equal 8, body["per_page"]
        assert_equal %w[giao-vien-ielts hoi-thao joy-english], body["results"].pluck("slug")
        assert_equal %w[cover_image excerpt id locale post_type published_at slug title], body["results"].first.keys.sort
      end

      test "filters by post type" do
        get "/api/v1/posts", params: { post_type: "recruitment" }

        assert_equal %w[giao-vien-ielts], response.parsed_body["results"].pluck("slug")
      end

      test "filters by several post types separated by commas" do
        get "/api/v1/posts", params: { post_type: "activity,event" }

        assert_response :ok
        assert_equal %w[hoi-thao joy-english], response.parsed_body["results"].pluck("slug")
      end

      test "rejects a list containing an unknown post type" do
        get "/api/v1/posts", params: { post_type: "activity,news" }

        assert_response :bad_request
      end

      test "searches title, excerpt and body" do
        get "/api/v1/posts", params: { q: "ielts 7.5" }

        assert_equal %w[giao-vien-ielts], response.parsed_body["results"].pluck("slug")
      end

      test "returns the requested locale and falls back to vi" do
        get "/api/v1/posts", params: { locale: "en" }

        results = response.parsed_body["results"].index_by { |post| post["slug"] }
        assert_equal "Joy English in September", results["joy-english"]["title"]
        assert_equal [ "vi", "Hội thảo du học" ], results["hoi-thao"].values_at("locale", "title")
      end

      test "returns the apply link in post details" do
        Post.find_by!(slug: "giao-vien-ielts").update!(apply_url: "https://docs.google.com/forms/d/abc/viewform")

        get "/api/v1/posts/giao-vien-ielts"
        assert_equal "https://docs.google.com/forms/d/abc/viewform", response.parsed_body["apply_url"]

        get "/api/v1/posts/hoi-thao"
        assert_nil response.parsed_body["apply_url"]
      end

      test "rejects an apply link that is not a web address" do
        post = Post.find_by!(slug: "giao-vien-ielts")

        assert_not post.update(apply_url: "javascript:alert(1)")
        assert post.errors.key?(:apply_url)
      end

      test "rejects an unknown post type" do
        get "/api/v1/posts", params: { post_type: "news", locale: "en" }

        assert_response :bad_request
        assert_equal "Unsupported post type. Use activity, event or recruitment.", response.parsed_body["error"]
      end

      test "shows a visible post with body and available locales" do
        get "/api/v1/posts/giao-vien-ielts"

        assert_response :ok
        body = response.parsed_body
        assert_equal "<p>Yêu cầu chứng chỉ IELTS 7.5</p>", body["body"]
        assert_equal %w[vi], body["available_locales"]
      end

      test "keeps editor formatting but strips scripts and makes storage links absolute" do
        html = %(<h2>Lịch học</h2><p onclick="x()"><strong>Đậm</strong> <a href="javascript:alert(1)">link</a></p>) +
               %(<figure class="image"><img src="/rails/active_storage/blobs/redirect/abc/a.png"></figure><script>alert(1)</script>)
        create_post("co-dinh-dang", "activity", 1.hour.ago, { vi: "Có định dạng" }, body: html)

        get "/api/v1/posts/co-dinh-dang"

        result = response.parsed_body["body"]
        assert_includes result, "<h2>Lịch học</h2>"
        assert_includes result, "<strong>Đậm</strong>"
        assert_includes result, %(src="http://www.example.com/rails/active_storage/blobs/redirect/abc/a.png")
        assert_no_match(/onclick|javascript:|<script/, result)
      end

      test "returns 404 for draft, scheduled and unknown posts" do
        %w[ban-nhap hen-gio khong-co].each do |slug|
          get "/api/v1/posts/#{slug}"

          assert_response :not_found, slug
        end
      end

      private

      def create_post(slug, post_type, published_at, titles, status: "published", body: nil)
        post = Post.new(slug: slug, post_type: post_type, status: status, published_at: published_at)
        titles.each do |locale, title|
          post.translations.build(locale: locale.to_s, title: title, excerpt: "Tóm tắt #{title}", body: body)
        end
        post.save!
      end
    end
  end
end
