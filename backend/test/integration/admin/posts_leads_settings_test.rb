require_relative "admin_test_case"

class AdminPostsLeadsSettingsTest < AdminTestCase
  setup { sign_in @admin }

  test "creates a published post and fills the publish time" do
    post "/admin/posts", params: { post: {
      slug: "hoi-thao-du-hoc", post_type: "event", status: "published", published_at: "",
      translations_attributes: { "0" => { locale: "vi", title: "Hội thảo du học", body: "Nội dung" } }
    } }

    created = Post.find_by!(slug: "hoi-thao-du-hoc")
    assert_redirected_to "/admin/posts/#{created.id}"
    assert created.published_at.present?

    get "/api/v1/posts/hoi-thao-du-hoc"
    assert_response :ok
  end

  test "schedules a post for later" do
    post "/admin/posts", params: { post: {
      slug: "hen-gio", post_type: "event", status: "published", published_at: 3.days.from_now.strftime("%Y-%m-%dT%H:%M"),
      translations_attributes: { "0" => { locale: "vi", title: "Hẹn giờ" } }
    } }

    get "/api/v1/posts/hen-gio"
    assert_response :not_found
  end

  test "hides a post" do
    item = create_post("joy-english")

    put "/admin/posts/#{item.id}/hide"

    assert item.reload.hidden?
  end

  test "updates the status of one lead" do
    lead = Lead.create!(full_name: "Nguyễn Văn An", phone: "0909911922")

    patch "/admin/leads/#{lead.id}", params: { lead: { status: "contacted", full_name: "Đổi tên" } }

    assert_equal [ "contacted", "Nguyễn Văn An" ], [ lead.reload.status, lead.full_name ]
  end

  test "updates the status of many leads at once" do
    leads = 2.times.map { |index| Lead.create!(full_name: "Khách #{index}", phone: "0909911922") }

    post "/admin/leads/batch_action", params: { batch_action: "mark_enrolled", collection_selection: leads.map(&:id) }

    assert_redirected_to "/admin/leads"
    assert_equal %w[enrolled enrolled], leads.map { |lead| lead.reload.status }
  end

  test "has no page to create leads by hand" do
    get "/admin/leads/new"

    assert_response :not_found
  end

  test "creates and validates settings" do
    post "/admin/settings", params: { setting: { key: "zalo_url", value: "https://zalo.me/0909911922" } }
    assert Setting.exists?(key: "zalo_url")

    post "/admin/settings", params: { setting: { key: "Sai Key", value: "x" } }
    assert_response :unprocessable_content
  end

  test "saves setting translations" do
    setting = Setting.create!(key: "address", value: "Đồng Nai")

    patch "/admin/settings/#{setting.id}", params: { setting: { translations_attributes: { "0" => { locale: "en", value: "Dong Nai" } } } }

    assert_equal "Dong Nai", Setting.to_h("en")["address"]
    get "/admin/settings/#{setting.id}/edit"
    assert_response :ok
    assert_select "textarea", text: /Dong Nai/
    get "/admin/settings/#{setting.id}"
    assert_includes response.body, "Dong Nai"
  end
end
