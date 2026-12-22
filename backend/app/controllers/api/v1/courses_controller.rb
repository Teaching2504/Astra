module Api
  module V1
    class CoursesController < BaseController
      def index
        courses = Course.visible.includes(:translations).with_cover
        courses = courses.where(category: category_param) if params[:category].present?
        courses = courses.search(query_param) if query_param.present?

        @courses, @pagination = paginate(courses)
      end

      def show
        @course = Course.visible.includes(:translations).with_cover.with_page_photos.find_by!(slug: params[:slug].to_s)
      end

      def schedules
        course = Course.visible.find_by!(slug: params[:slug].to_s)
        @schedules = course.schedules.upcoming
      end

      private

      def category_param
        category = params[:category].to_s
        raise InvalidParameter, "invalid_category" unless Course.categories.key?(category)

        category
      end
    end
  end
end
