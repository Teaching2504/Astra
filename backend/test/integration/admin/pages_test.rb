require_relative "admin_test_case"

class AdminPagesTest < AdminTestCase
  setup do
    sign_in @admin
    @course = create_course("ielts")
    @course.schedules.create!(start_date: Date.current + 7, schedule_text: "Thứ 2 – Thứ 4", tuition_fee: 6_000_000)
    @post = create_post("joy-english")
    @lead = Lead.create!(full_name: "Nguyễn Văn An", phone: "0909911922", course: @course)
    @setting = Setting.create!(key: "hotline", value: "0909 911 922")
  end

  test "every admin page renders" do
    [
      "/admin", "/admin/leads", "/admin/leads/#{@lead.id}", "/admin/leads/#{@lead.id}/edit",
      "/admin/courses", "/admin/courses/new", "/admin/courses/#{@course.id}", "/admin/courses/#{@course.id}/edit",
      "/admin/posts", "/admin/posts/new", "/admin/posts/#{@post.id}", "/admin/posts/#{@post.id}/edit",
      "/admin/settings", "/admin/settings/new", "/admin/admin_users", "/admin/admin_users/#{@admin.id}/edit",
      "/admin/leads?q[full_name_cont]=an&scope=pending", "/admin/courses?q[translations_title_cont]=ielts"
    ].each do |path|
      get path

      assert_response :ok, path
    end
  end

  test "dashboard shows new leads" do
    get "/admin"

    assert_includes response.body, "Nguyễn Văn An"
    assert_includes response.body, "Phản hồi mới"
  end
end
