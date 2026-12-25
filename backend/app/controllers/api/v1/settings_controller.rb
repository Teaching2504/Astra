module Api
  module V1
    class SettingsController < BaseController
      def index
        render json: Setting.to_h(@locale)
      end
    end
  end
end
