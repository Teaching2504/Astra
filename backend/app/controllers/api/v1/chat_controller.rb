module Api
  module V1
    class ChatController < BaseController
      ROLES = %w[user assistant].freeze

      def create
        message = params[:message].to_s.strip
        return render_error("invalid_chat_message", :bad_request) if message.empty? || message.length > ChatAssistant::MAX_MESSAGE_LENGTH

        history = history_param
        return render_error("invalid_chat_history", :bad_request) unless history

        render json: { reply: ChatAssistant.new(locale: @locale).reply(message, history), mode: "ai" }
      rescue ChatAssistant::Unavailable => error
        Rails.logger.warn("[Chat] #{error.message}, answering from center data")
        render json: { reply: ChatFaq.new(locale: @locale).reply(message), mode: "faq" }
      end

      private

      def history_param
        raw = params[:history]
        return [] if raw.blank?
        return unless raw.is_a?(Array) && raw.length <= ChatAssistant::MAX_HISTORY

        turns = raw.map do |turn|
          return unless turn.respond_to?(:permit)

          role = turn[:role].to_s
          content = turn[:content].to_s.strip
          limit = role == "user" ? ChatAssistant::MAX_MESSAGE_LENGTH : ChatAssistant::MAX_REPLY_LENGTH
          return unless ROLES.include?(role) && content.present? && content.length <= limit

          { role: role, content: content }
        end

        alternating = turns.each_with_index.all? { |turn, index| turn[:role] == ROLES[index % 2] }
        alternating && turns.last[:role] == "assistant" ? turns : nil
      end
    end
  end
end
