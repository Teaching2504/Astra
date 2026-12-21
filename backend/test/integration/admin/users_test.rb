require_relative "admin_test_case"

class AdminUsersTest < AdminTestCase
  setup do
    sign_in @admin
    @user = User.create!(full_name: "Nguyễn Văn An", email: "an.nguyen@gmail.com", phone: "0909911922", password: "matkhau123")
  end

  test "lists, filters and shows users without password data" do
    get "/admin/users", params: { q: { email_cont: "an.nguyen" } }

    assert_response :ok
    assert_includes response.body, "Nguyễn Văn An"
    assert_not_includes response.body, @user.password_digest

    get "/admin/users/#{@user.id}"
    assert_response :ok
    assert_includes response.body, "Khóa tài khoản"
  end

  test "locks and unlocks a user" do
    UserSession.start(@user, ip_address: "127.0.0.1", user_agent: "test")

    put "/admin/users/#{@user.id}/lock"
    assert_redirected_to "/admin/users/#{@user.id}"
    assert @user.reload.locked?
    assert_equal 0, @user.sessions.count

    put "/admin/users/#{@user.id}/unlock"
    assert @user.reload.active?
  end

  test "locks users in batch" do
    post "/admin/users/batch_action", params: { batch_action: "lock", collection_selection: [ @user.id ] }

    assert @user.reload.locked?
  end

  test "deletes a user with their sessions" do
    UserSession.start(@user, ip_address: "127.0.0.1", user_agent: "test")

    assert_difference [ "User.count", "UserSession.count" ], -1 do
      delete "/admin/users/#{@user.id}"
    end
  end

  test "does not allow creating or editing users" do
    get "/admin/users/new"
    assert_response :not_found

    get "/admin/users/#{@user.id}/edit"
    assert_response :not_found
  end
end
