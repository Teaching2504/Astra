require "test_helper"

module Api
  module V1
    class CourseSchedulesTest < ActionDispatch::IntegrationTest
      setup do
        @ielts = create_course("ielts")
        @ielts.schedules.create!(start_date: Date.current + 30, schedule_text: "Thứ 7", tuition_fee: 6_000_000)
        @ielts.schedules.create!(start_date: Date.current, schedule_text: "Thứ 2 – Thứ 4", tuition_fee: nil)
        @ielts.schedules.create!(start_date: Date.current - 1, schedule_text: "Đã khai giảng")
        @ielts.schedules.create!(start_date: Date.current + 10, schedule_text: "Đã đóng", status: "closed")
      end

      test "lists open upcoming schedules by start date" do
        get "/api/v1/courses/ielts/schedules"

        assert_response :ok
        body = response.parsed_body
        assert_equal 2, body["count"]
        assert_equal [ "Thứ 2 – Thứ 4", "Thứ 7" ], body["results"].pluck("schedule_text")
      end

      test "returns schedule fields" do
        get "/api/v1/courses/ielts/schedules"

        schedule = response.parsed_body["results"].last
        assert_equal %w[id schedule_text start_date status tuition_fee], schedule.keys.sort
        assert_equal (Date.current + 30).iso8601, schedule["start_date"]
        assert_equal 6_000_000, schedule["tuition_fee"]
        assert_nil response.parsed_body["results"].first["tuition_fee"]
      end

      test "shows weekdays and times in the requested language" do
        @ielts.schedules.create!(start_date: Date.current + 1, weekdays: [ "", "5", "1", "3" ], start_time: "18:00", end_time: "19:30")

        {
          "vi" => "Thứ 2 – Thứ 4 – Thứ 6, 18:00 – 19:30",
          "en" => "Mon, Wed, Fri, 18:00 – 19:30",
          "zh-Hans" => "周一、周三、周五 18:00 – 19:30",
          "zh-Hant" => "週一、週三、週五 18:00 – 19:30"
        }.each do |locale, text|
          get "/api/v1/courses/ielts/schedules", params: { locale: locale }

          assert_equal text, response.parsed_body["results"].second["schedule_text"]
        end
      end

      test "requires weekdays and a valid time range" do
        build = ->(**times) { @ielts.schedules.new(start_date: Date.current, schedule_text: "x", **times) }

        assert build.call(weekdays: [ 7 ]).valid?
        assert_not build.call(start_time: "18:00", end_time: "19:00").valid?
        assert_not build.call(weekdays: [ 1 ], start_time: "18:00").valid?
        assert_not build.call(weekdays: [ 1 ], start_time: "19:00", end_time: "18:00").valid?
        assert_not build.call(weekdays: [ 1 ], start_time: "25:00", end_time: "26:00").valid?
      end

      test "returns an empty list for a course without schedules" do
        create_course("giao-tiep")

        get "/api/v1/courses/giao-tiep/schedules"

        assert_response :ok
        assert_equal 0, response.parsed_body["count"]
      end

      test "returns 404 for hidden or unknown courses" do
        @ielts.update!(status: "hidden")

        %w[ielts khong-co].each do |slug|
          get "/api/v1/courses/#{slug}/schedules"

          assert_response :not_found, slug
        end
      end

      test "a course with schedules cannot be deleted" do
        assert_not @ielts.destroy
        assert @ielts.errors[:base].any?
        assert Course.exists?(@ielts.id)
        assert_equal 1, @ielts.translations.reload.count
      end

      test "validates schedule data" do
        schedule = @ielts.schedules.new(start_date: nil, schedule_text: "", tuition_fee: -1, status: "unknown")

        assert_not schedule.valid?
        assert_equal %i[schedule_text start_date status tuition_fee], schedule.errors.attribute_names.sort
        assert_not @ielts.schedules.new(start_date: Date.current, schedule_text: "x", tuition_fee: 1.5).valid?
      end

      private

      def create_course(slug)
        course = Course.new(slug: slug, category: "english", status: "published")
        course.translations.build(locale: "vi", title: slug)
        course.save!
        course
      end
    end
  end
end
