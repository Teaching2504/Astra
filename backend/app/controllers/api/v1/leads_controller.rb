module Api
  module V1
    class LeadsController < BaseController
      def create
        return render_created if params[:website].present?

        lead = Lead.new(lead_params.merge(locale: @locale, source: source_param))

        if lead.save
          render_created
        else
          render json: {
            error: I18n.t("api.errors.invalid_lead", locale: @locale),
            fields: lead.errors.attribute_names.uniq.index_with { |field| I18n.t(field, scope: "api.leads.fields", locale: @locale) }
          }, status: :bad_request
        end
      end

      private

      def lead_params
        params.permit(:full_name, :phone, :email, :course_id, :message).to_h.transform_values(&:to_s)
      end

      def source_param
        params[:source].to_s == "chatbot" ? "chatbot" : "form"
      end

      def render_created
        render json: { message: I18n.t("api.leads.created", locale: @locale) }, status: :created
      end
    end
  end
end
