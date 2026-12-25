module AdminAutoTranslation
  def auto_translate
    controller { include AdminAutoTranslation::Actions }

    member_action :retranslate, method: :put do
      if GeminiTranslator.configured?
        run_translation(resource, refresh: ContentTranslator::FIELDS)
        redirect_to smart_resource_url
      else
        redirect_to resource_path(resource), alert: AdminAutoTranslation::MISSING_KEY
      end
    end

    action_item :retranslate, only: :show, if: proc { GeminiTranslator.configured? } do
      link_to "Dịch lại từ tiếng Việt", url_for(action: :retranslate, id: resource.id), method: :put,
              data: { confirm: "Dịch lại sẽ thay toàn bộ bản tiếng Anh và tiếng Trung hiện có, kể cả phần đã sửa tay. Tiếp tục?" }
    end
  end

  MISSING_KEY = "Chưa có khóa GEMINI_API_KEY nên chưa nhờ AI dịch được. Hãy tự nhập bản dịch.".freeze

  module Actions
    extend ActiveSupport::Concern

    included do
      before_action :clean_translation_params, only: %i[create update]
    end

    private

    def create_resource(object)
      super.tap { |saved| translate_saved(object) if saved }
    end

    def update_resource(object, attributes)
      super.tap { |saved| translate_saved(object) if saved }
    end

    def smart_resource_url
      return super unless @translate_by_hand

      edit_resource_url(resource, translation_mode: "manual")
    end

    def translate_saved(record)
      return unless record.translation_mode == "ai"

      if GeminiTranslator.configured?
        run_translation(record, refresh: changed_source_fields(record))
      else
        ask_to_translate_by_hand("Đã lưu bản tiếng Việt. #{MISSING_KEY}")
      end
    end

    def run_translation(record, refresh:)
      translator = ContentTranslator.new(record, refresh: refresh)
      return if translator.missing_locales.empty?

      translator.call
      flash[:notice] = "Đã lưu và nhờ AI dịch xong. Hãy đọc lại bản dịch trước khi đăng."
    rescue GeminiTranslator::TemporaryError => e
      log_translation_error(record, e)
      TranslateContentJob.perform_later(record, refresh: refresh)
      flash[:alert] = "Đã lưu bản tiếng Việt. Dịch vụ dịch đang bận, hệ thống sẽ tự thử lại. Tải lại trang sau vài phút để xem."
    rescue GeminiTranslator::QuotaExceeded => e
      log_translation_error(record, e)
      ask_to_translate_by_hand("Đã lưu bản tiếng Việt, nhưng đã hết lượt dịch AI miễn phí. #{remaining_message(translator)}")
    rescue GeminiTranslator::Error, ActiveRecord::RecordInvalid => e
      log_translation_error(record, e)
      ask_to_translate_by_hand("Đã lưu bản tiếng Việt, nhưng AI chưa dịch được. #{remaining_message(translator)}")
    end

    def remaining_message(translator)
      "Hãy chuyển sang tự nhập: #{helpers.admin_locale_names(translator.remaining_locales)}."
    end

    def ask_to_translate_by_hand(message)
      flash[:alert] = message
      @translate_by_hand = true
    end

    def log_translation_error(record, error)
      Rails.logger.error("Auto translation failed for #{record.to_global_id}: #{error.message}")
    end

    def changed_source_fields(record)
      source = record.translations.find { |translation| translation.locale == ApplicationRecord::DEFAULT_LOCALE }
      return [] if source.previously_new_record?

      source.saved_changes.keys & ContentTranslator::FIELDS
    end

    def clean_translation_params
      translations = params.dig(resource_class.model_name.param_key, :translations_attributes)
      return unless translations.respond_to?(:each_pair)

      translations.each_pair.to_a.each do |index, values|
        next if values[:locale].blank? || values[:locale] == ApplicationRecord::DEFAULT_LOCALE || !values.key?(:title)
        next if ContentTranslator::FIELDS.any? { |field| values[field].present? }

        values[:id].present? ? values[:_destroy] = "1" : translations.delete(index)
      end
    end
  end
end
