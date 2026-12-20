module Api
  module V1
    class PostsController < BaseController
      def index
        posts = Post.visible.includes(:translations).with_cover
        posts = posts.where(post_type: post_type_param) if params[:post_type].present?
        posts = posts.search(query_param) if query_param.present?

        @posts, @pagination = paginate(posts)
      end

      def show
        @post = Post.visible.includes(:translations).find_by!(slug: params[:slug].to_s)
      end

      private

      def post_type_param
        post_types = params[:post_type].to_s.split(",").map(&:strip).uniq
        raise InvalidParameter, "invalid_post_type" if post_types.empty? || !post_types.all? { |type| Post.post_types.key?(type) }

        post_types
      end
    end
  end
end
