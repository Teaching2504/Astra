require "test_helper"

module Api
  module V1
    class AuthTest < ActionDispatch::IntegrationTest
      PASSWORD = "matkhau123"

      setup do
        Rack::Attack.reset!
      end

      test "registers a user and returns a token" do
        assert_difference [ "User.count", "UserSession.count" ], 1 do
          post_json "/api/v1/auth/register", full_name: "  Nguyễn  Văn An ", email: " An.Nguyen+lop1@Gmail.com ", phone: "+84 909 911 922", password: PASSWORD, locale: "en"
        end

        assert_response :created
        body = response.parsed_body
        assert_equal "Your account has been created. Welcome to ASTRA!", body["message"]
        assert body["token"].present?
        assert_equal [ "Nguyễn Văn An", "an.nguyen+lop1@gmail.com", "0909911922", "en" ],
                     body["user"].values_at("full_name", "email", "phone", "locale")
        assert_not body["user"].key?("password_digest")
        assert_equal "annguyen@gmail.com", User.last.email_canonical
        assert_not_equal body["token"], UserSession.last.token_digest
      end

      test "allows only one account per gmail address" do
        create_user(email: "an.nguyen@gmail.com")

        %w[annguyen@gmail.com AN.NGUYEN+abc@gmail.com a.n.nguyen@googlemail.com].each do |email|
          assert_no_difference "User.count" do
            post_json "/api/v1/auth/register", full_name: "Người Khác", email: email, password: PASSWORD
          end

          assert_response :bad_request
          assert_equal({ "email" => "Email này đã có tài khoản. Mỗi email chỉ được tạo một tài khoản." }, response.parsed_body["fields"])
        end
      end

      test "keeps dots for non gmail addresses" do
        create_user(email: "an.nguyen@astra.edu.vn")
        post_json "/api/v1/auth/register", full_name: "Người Khác", email: "annguyen@astra.edu.vn", password: PASSWORD

        assert_response :created
      end

      test "rejects a phone number used by another account" do
        create_user(phone: "0909911922")
        post_json "/api/v1/auth/register", full_name: "Người Khác", email: "khac@example.com", phone: "+84909911922", password: PASSWORD

        assert_response :bad_request
        assert_equal %w[phone], response.parsed_body["fields"].keys
      end

      test "rejects invalid sign up data with field messages" do
        assert_no_difference "User.count" do
          post_json "/api/v1/auth/register", full_name: "A", email: "abc", phone: "123", password: "1", locale: "zh-Hans"
        end

        assert_response :bad_request
        body = response.parsed_body
        assert_equal "请检查注册信息。", body["error"]
        assert_equal %w[email full_name password phone], body["fields"].keys.sort
      end

      test "ignores fields that clients must not set" do
        post_json "/api/v1/auth/register", full_name: "Trần Bình", email: "binh@example.com", password: PASSWORD, status: "locked", email_canonical: "x@x.com"

        assert_response :created
        assert_equal [ "active", "binh@example.com" ], [ User.last.status, User.last.email_canonical ]
      end

      test "logs in with email or phone" do
        user = create_user(email: "an.nguyen@gmail.com", phone: "0909911922")

        [ "AnNguyen@gmail.com", "0909 911 922", "+84909911922" ].each do |login|
          post_json "/api/v1/auth/login", login: login, password: PASSWORD

          assert_response :ok
          assert_equal user.id, response.parsed_body.dig("user", "id")
        end
        assert user.reload.last_sign_in_at.present?
      end

      test "rejects a wrong password or unknown account with the same message" do
        create_user(email: "an@example.com")

        [ %w[an@example.com sai-mat-khau], [ "khong-co@example.com", PASSWORD ] ].each do |login, password|
          post_json "/api/v1/auth/login", login: login, password: password

          assert_response :unauthorized
          assert_equal "Email/số điện thoại hoặc mật khẩu không đúng.", response.parsed_body["error"]
        end
      end

      test "refuses a locked account" do
        create_user(email: "an@example.com", status: "locked")
        post_json "/api/v1/auth/login", login: "an@example.com", password: PASSWORD

        assert_response :forbidden
      end

      test "returns the current user and logs out" do
        create_user(email: "an@example.com")
        post_json "/api/v1/auth/login", login: "an@example.com", password: PASSWORD
        headers = { "Authorization" => "Bearer #{response.parsed_body['token']}" }

        get "/api/v1/auth/me", headers: headers
        assert_response :ok
        assert_equal "an@example.com", response.parsed_body.dig("user", "email")

        delete "/api/v1/auth/logout", headers: headers
        assert_response :no_content

        get "/api/v1/auth/me", headers: headers
        assert_response :unauthorized
      end

      test "requires a valid token" do
        get "/api/v1/auth/me"
        assert_response :unauthorized

        get "/api/v1/auth/me", headers: { "Authorization" => "Bearer sai-token" }
        assert_response :unauthorized

        delete "/api/v1/auth/logout"
        assert_response :unauthorized
      end

      test "rejects expired sessions and sessions of locked users" do
        user = create_user(email: "an@example.com")
        session, token = UserSession.start(user, ip_address: "127.0.0.1", user_agent: "test")
        session.update!(expires_at: 1.minute.ago)

        get "/api/v1/auth/me", headers: { "Authorization" => "Bearer #{token}" }
        assert_response :unauthorized

        _session, token = UserSession.start(user, ip_address: "127.0.0.1", user_agent: "test")
        user.update!(status: "locked")

        get "/api/v1/auth/me", headers: { "Authorization" => "Bearer #{token}" }
        assert_response :unauthorized
        assert_equal 0, user.sessions.count
      end

      test "limits sign up attempts per IP" do
        5.times { |index| post_json "/api/v1/auth/register", full_name: "Người #{index}", email: "a#{index}@example.com", password: PASSWORD }
        post_json "/api/v1/auth/register", full_name: "Người 6", email: "a6@example.com", password: PASSWORD, locale: "en"

        assert_response :too_many_requests
        assert_equal "Too many requests. Please wait a moment and try again.", response.parsed_body["error"]
      end

      test "limits login attempts per account" do
        create_user(email: "an@example.com")
        10.times { |index| post_json "/api/v1/auth/login", { login: "an@example.com", password: "sai" }, ip: "10.0.0.#{index}" }
        post_json "/api/v1/auth/login", { login: "AN@example.com", password: PASSWORD }, ip: "10.0.1.1"

        assert_response :too_many_requests
      end

      private

      def post_json(path, payload = nil, ip: "127.0.0.1", **attributes)
        post path, params: (payload || attributes).to_json, headers: { "Content-Type" => "application/json", "REMOTE_ADDR" => ip }
      end

      def create_user(email: "hocvien@example.com", phone: nil, status: "active")
        User.create!(full_name: "Học Viên", email: email, phone: phone, password: PASSWORD, status: status)
      end
    end
  end
end
