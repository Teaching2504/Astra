require_relative "admin_test_case"

class AdminCoursesTest < AdminTestCase
  setup { sign_in @admin }

  test "creates a course with translations and a schedule" do
    assert_difference [ "Course.count", "CourseSchedule.count" ], 1 do
      post "/admin/courses", params: { course: {
        slug: "tieng-han", category: "english", status: "published",
        translations_attributes: {
          "0" => { locale: "vi", title: "Tiếng Hàn", summary: "Tóm tắt" },
          "1" => { locale: "en", title: "Korean" }
        },
        schedules_attributes: { "0" => { start_date: (Date.current + 10).iso8601, schedule_text: "Thứ 7", tuition_fee: "4500000", status: "open" } }
      } }
    end

    course = Course.find_by!(slug: "tieng-han")
    assert_redirected_to "/admin/courses/#{course.id}"
    assert_equal %w[en vi], course.translations.map(&:locale).sort
    assert_equal 4_500_000, course.schedules.first.tuition_fee
  end

  test "puts a new course after the existing ones without asking for a position" do
    create_course("ielts").update!(position: 6)

    get "/admin/courses/new"
    assert_select "[name='course[position]']", 0
    post "/admin/courses", params: { course: { slug: "moi", category: "english", status: "published",
                                               translations_attributes: { "0" => { locale: "vi", title: "Mới" } } } }

    assert_equal 7, Course.find_by!(slug: "moi").position
    assert_equal %w[ielts moi], Course.visible.map(&:slug)
  end

  test "saves weekdays and times picked in the schedule form" do
    course = create_course("ielts")

    patch "/admin/courses/#{course.id}", params: { course: { schedules_attributes: {
      "0" => { start_date: (Date.current + 10).iso8601, weekdays: [ "", "2", "4" ], start_time: "17:30", end_time: "19:00", schedule_text: "", status: "open" }
    } } }

    assert_redirected_to "/admin/courses/#{course.id}"
    schedule = course.schedules.first
    assert_equal [ 2, 4 ], schedule.weekdays
    assert_equal "Thứ 3 – Thứ 5, 17:30 – 19:00", schedule.schedule_text

    get "/admin/courses/#{course.id}/edit"
    assert_select "input[type=checkbox][name*=weekdays][checked]", 2
  end

  test "refuses a course without a Vietnamese translation" do
    assert_no_difference "Course.count" do
      post "/admin/courses", params: { course: {
        slug: "thieu-vi", category: "english", status: "draft",
        translations_attributes: { "0" => { locale: "en", title: "English only" } }
      } }
    end

    assert_response :unprocessable_content
    assert_includes response.body, "phải có bản tiếng Việt (vi)"
  end

  test "uploads a cover photo that the API returns as a full url" do
    course = create_course("ielts")

    patch "/admin/courses/#{course.id}", params: { course: { cover_photo: fixture_file_upload("cover.png", "image/png") } }

    assert_redirected_to "/admin/courses/#{course.id}"
    assert course.reload.cover_photo.attached?

    get "/api/v1/courses/ielts"
    assert_match %r{\Ahttp://www.example.com/rails/active_storage/blobs/.+/cover.png\z}, response.parsed_body["cover_image"]
  end

  test "rejects a cover that is not an image" do
    course = create_course("ielts")

    patch "/admin/courses/#{course.id}", params: { course: { cover_photo: fixture_file_upload("not_image.txt", "text/plain") } }

    assert_response :unprocessable_content
    assert_includes response.body, "chỉ nhận ảnh JPG, PNG hoặc WEBP"
    assert_not course.reload.cover_photo.attached?
  end

  test "removes the current cover photo" do
    course = create_course("ielts")
    course.cover_photo.attach(io: file_fixture("cover.png").open, filename: "cover.png", content_type: "image/png")

    patch "/admin/courses/#{course.id}", params: { course: { remove_cover_photo: "1" } }

    perform_enqueued_jobs
    assert_not course.reload.cover_photo.attached?
  end

  test "uploads course page photos that the API returns as full urls" do
    course = create_course("ielts")

    patch "/admin/courses/#{course.id}", params: { course: {
      banner_photo: fixture_file_upload("cover.png", "image/png"),
      intro_photo: fixture_file_upload("cover.png", "image/png"),
      gallery_photos: [ "", fixture_file_upload("cover.png", "image/png"), fixture_file_upload("cover.png", "image/png") ]
    } }

    assert_redirected_to "/admin/courses/#{course.id}"
    get "/api/v1/courses/ielts"
    body = response.parsed_body
    assert_match %r{\Ahttp://www.example.com/rails/active_storage/blobs/.+/cover.png\z}, body["banner_image"]
    assert_match %r{/cover.png\z}, body["intro_image"]
    assert_equal 2, body["gallery"].size
  end

  test "keeps gallery photos when the gallery field is left empty" do
    course = create_course("ielts")
    course.gallery_photos.attach(io: file_fixture("cover.png").open, filename: "cover.png", content_type: "image/png")

    patch "/admin/courses/#{course.id}", params: { course: { age_group: "7-12", gallery_photos: [ "" ] } }

    assert_redirected_to "/admin/courses/#{course.id}"
    assert_equal 1, course.reload.gallery_photos.count
  end

  test "rejects gallery files that are not images" do
    course = create_course("ielts")

    patch "/admin/courses/#{course.id}", params: { course: { gallery_photos: [ fixture_file_upload("not_image.txt", "text/plain") ] } }

    assert_response :unprocessable_content
    assert_includes response.body, "chỉ nhận ảnh JPG, PNG hoặc WEBP"
  end

  test "hides a course" do
    course = create_course("ielts")

    put "/admin/courses/#{course.id}/hide"

    assert_redirected_to "/admin/courses/#{course.id}"
    assert course.reload.hidden?
  end

  test "does not delete a course that has schedules" do
    course = create_course("ielts")
    course.schedules.create!(start_date: Date.current + 5, schedule_text: "Thứ 7")

    delete "/admin/courses/#{course.id}"

    assert_redirected_to "/admin/courses/#{course.id}"
    assert Course.exists?(course.id)
    follow_redirect!
    assert_includes response.body, "không xóa được"
  end

  test "deletes a course without schedules" do
    course = create_course("ielts")

    delete "/admin/courses/#{course.id}"

    assert_redirected_to "/admin/courses"
    assert_not Course.exists?(course.id)
  end

  test "removes a schedule through the form" do
    course = create_course("ielts")
    schedule = course.schedules.create!(start_date: Date.current + 5, schedule_text: "Thứ 7")

    patch "/admin/courses/#{course.id}", params: { course: { schedules_attributes: { "0" => { id: schedule.id, _destroy: "1" } } } }

    assert_not CourseSchedule.exists?(schedule.id)
  end
end
