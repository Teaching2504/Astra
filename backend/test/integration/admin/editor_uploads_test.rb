require_relative "admin_test_case"

class EditorUploadsTest < AdminTestCase
  test "requires an admin session" do
    post "/admin/editor_uploads", params: { upload: fixture_file_upload("cover.png", "image/png") }

    assert_response :redirect
    assert_equal 0, ActiveStorage::Blob.count
  end

  test "stores an image and returns its path" do
    sign_in @admin

    post "/admin/editor_uploads", params: { upload: fixture_file_upload("cover.png", "image/png") }

    assert_response :created
    assert_match %r{\A/rails/active_storage/blobs/}, response.parsed_body["url"]
    assert_equal 1, ActiveStorage::Blob.count
  end

  test "rejects files that are not images" do
    sign_in @admin

    post "/admin/editor_uploads", params: { upload: fixture_file_upload("not_image.txt", "text/plain") }

    assert_response :unprocessable_content
    assert_equal "Chỉ nhận ảnh JPG, PNG, WEBP hoặc GIF.", response.parsed_body.dig("error", "message")
  end
end
