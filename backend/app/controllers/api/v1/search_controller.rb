module Api
  module V1
    class SearchController < BaseController
      RESULT_LIMIT = 5

      def index
        @query = query_param
        raise InvalidParameter, "missing_query" if @query.blank?

        courses = Course.visible.search(@query)
        posts = Post.visible.search(@query)

        @courses_count = courses.count
        @courses = courses.includes(:translations).with_cover.limit(RESULT_LIMIT)
        @posts_count = posts.count
        @posts = posts.includes(:translations).with_cover.limit(RESULT_LIMIT)
      end
    end
  end
end
