module Api
  module V1
    class SettingsController < BaseController
      def index
        render json: Setting.to_h
      end
    end
  end
end
