require "test_helper"

class AdminTestCase < ActionDispatch::IntegrationTest
  PASSWORD = "mat-khau-rat-dai-123".freeze

  setup do
    Rack::Attack.reset!
    @admin = AdminUser.create!(email: "admin@astra.edu.vn", password: PASSWORD, password_confirmation: PASSWORD)
  end

  private

  def create_course(slug, status: "published")
    course = Course.new(slug: slug, category: "english", status: status)
    course.translations.build(locale: "vi", title: "Khóa #{slug}")
    course.save!
    course
  end

  def create_post(slug)
    post = Post.new(slug: slug, post_type: "activity", status: "published")
    post.translations.build(locale: "vi", title: "Bài #{slug}")
    post.save!
    post
  end
end
