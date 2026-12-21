module Api
  module V1
    class BaseController < ActionController::API
      include ActionController::Helpers
      helper RichTextHelper

      PER_PAGE = 8
      MAX_QUERY_LENGTH = 100

      class InvalidParameter < StandardError; end

      rescue_from StandardError, with: :render_server_error if Rails.env.production?
      rescue_from ActiveRecord::RecordNotFound, with: :render_not_found
      rescue_from InvalidParameter do |error|
        render_error(error.message, :bad_request)
      end

      before_action :set_locale

      def route_not_found
        render_not_found
      end

      private

      def process_action(*)
        super
      rescue ActionController::BadRequest, ActionDispatch::Http::Parameters::ParseError
        render_error("invalid_request", :bad_request)
      end

      def set_locale
        @locale = params[:locale].presence || ApplicationRecord::DEFAULT_LOCALE
        raise InvalidParameter, "invalid_locale" unless ApplicationRecord::LOCALES.include?(@locale)
      end

      def response_locale
        ApplicationRecord::LOCALES.include?(@locale) ? @locale : ApplicationRecord::DEFAULT_LOCALE
      end

      def render_error(key, status)
        render json: { error: I18n.t(key, scope: "api.errors", locale: response_locale) }, status: status
      end

      def render_not_found
        render_error("not_found", :not_found)
      end

      def bearer_token
        header = request.authorization.to_s
        header.start_with?("Bearer ") ? header.delete_prefix("Bearer ").strip : nil
      end

      def current_session
        return @current_session if defined?(@current_session)

        @current_session = UserSession.authenticate(bearer_token)
      end

      def current_user
        current_session&.user
      end

      def authenticate_user!
        render_error("unauthorized", :unauthorized) unless current_user
      end

      def render_server_error(error)
        Rails.logger.error("[API] #{error.class}: #{error.message}")
        render_error("server_error", :internal_server_error)
      end

      def query_param
        params[:q].to_s.strip.first(MAX_QUERY_LENGTH)
      end

      def page_param
        return 1 if params[:page].blank?

        page = Integer(params[:page].to_s, 10, exception: false)
        raise InvalidParameter, "invalid_page" unless page&.positive?

        page
      end

      def paginate(scope)
        page = page_param
        records = scope.offset((page - 1) * PER_PAGE).limit(PER_PAGE)
        [ records, { count: scope.count, page: page, per_page: PER_PAGE } ]
      end
    end
  end
end
