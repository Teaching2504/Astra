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
        post_type = params[:post_type].to_s
        raise InvalidParameter, "invalid_post_type" unless Post.post_types.key?(post_type)

        post_type
      end
    end
  end
end
