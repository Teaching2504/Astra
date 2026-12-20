require_relative "admin_test_case"

class AdminAuthenticationTest < AdminTestCase
  test "redirects guests to the login page" do
    get "/admin"

    assert_redirected_to "/admin/login"
  end

  test "shows the login page in Vietnamese" do
    get "/admin/login"

    assert_response :ok
    assert_includes response.body, "Đăng nhập"
  end

  test "signs in with the correct password" do
    post "/admin/login", params: { admin_user: { email: "ADMIN@astra.edu.vn ", password: PASSWORD } }

    assert_redirected_to "/admin"
    follow_redirect!
    assert_response :ok
  end

  test "rejects a wrong password" do
    post "/admin/login", params: { admin_user: { email: @admin.email, password: "sai-mat-khau-123" } }

    assert_response :unprocessable_content
    get "/admin"
    assert_redirected_to "/admin/login"
  end

  test "locks the account after 10 failed attempts" do
    10.times { @admin.valid_for_authentication? { false } }

    assert @admin.reload.access_locked?
    assert_not @admin.valid_for_authentication? { @admin.valid_password?(PASSWORD) }
  end

  test "limits login attempts per IP" do
    5.times { post "/admin/login", params: { admin_user: { email: @admin.email, password: "sai-mat-khau-123" } } }

    post "/admin/login", params: { admin_user: { email: @admin.email, password: PASSWORD } }

    assert_response :too_many_requests
  end

  test "has no public registration page" do
    get "/admin/sign_up"
    assert_response :not_found

    sign_in @admin
    get "/admin/admin_users/new"
    assert_response :not_found
  end

  test "allows only one admin account" do
    second = AdminUser.new(email: "khac@astra.edu.vn", password: PASSWORD, password_confirmation: PASSWORD)

    assert_not second.save
    assert_includes second.errors.full_messages, "Chỉ được có một tài khoản quản trị"
  end

  test "changes the email without re-entering the password" do
    sign_in @admin

    patch "/admin/admin_users/#{@admin.id}", params: { admin_user: { email: "moi@astra.edu.vn", password: "", password_confirmation: "" } }

    assert_redirected_to "/admin/admin_users/#{@admin.id}"
    assert_equal "moi@astra.edu.vn", @admin.reload.email
    assert @admin.valid_password?(PASSWORD)
  end
end
