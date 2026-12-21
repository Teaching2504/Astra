module Api
  module V1
    class AuthController < BaseController
      before_action :authenticate_user!, only: %i[logout me]

      def register
        user = User.new(register_params.merge(locale: @locale))

        if user.save
          render_session(user, status: :created, message: I18n.t("api.auth.registered", locale: @locale))
        else
          render_invalid_user(user)
        end
      rescue ActiveRecord::RecordNotUnique
        render_invalid_user(user.tap { |record| record.errors.add(:email, :taken) })
      end

      def login
        user = User.find_by_login(params[:login])

        unless user&.authenticate(params[:password].to_s)
          return render_error("invalid_credentials", :unauthorized)
        end
        return render_error("account_locked", :forbidden) if user.locked?

        user.update_columns(last_sign_in_at: Time.current, locale: @locale)
        render_session(user, status: :ok)
      end

      def logout
        current_session.destroy
        head :no_content
      end

      def me
        render json: { user: user_json(current_user) }
      end

      private

      def register_params
        params.permit(:full_name, :email, :phone, :password).to_h.transform_values(&:to_s)
      end

      def render_session(user, status:, message: nil)
        session, token = UserSession.start(user, ip_address: request.remote_ip, user_agent: request.user_agent)
        body = { user: user_json(user), token: token, expires_at: session.expires_at.iso8601 }
        body[:message] = message if message
        render json: body, status: status
      end

      def render_invalid_user(user)
        fields = user.errors.details.each_with_object({}) do |(field, details), result|
          next unless %i[full_name email phone password locale].include?(field)

          key = details.any? { |detail| detail[:error] == :taken } ? "#{field}_taken" : field
          result[field] = I18n.t(key, scope: "api.auth.fields", locale: @locale)
        end

        render json: { error: I18n.t("api.errors.invalid_user", locale: @locale), fields: fields }, status: :bad_request
      end

      def user_json(user)
        {
          id: user.id,
          full_name: user.full_name,
          email: user.email,
          phone: user.phone,
          locale: user.locale,
          created_at: user.created_at.iso8601
        }
      end
    end
  end
end
