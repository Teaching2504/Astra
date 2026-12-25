module AdminAutoTranslation
  def auto_translate
    after_save do |record|
      if AzureTranslator.configured? && record.persisted? && record.errors.empty? && ContentTranslator.missing_locales(record).any?
        TranslateContentJob.perform_later(record)
      end
    end

    member_action :retranslate, method: :put do
      if AzureTranslator.configured?
        TranslateContentJob.perform_later(resource, overwrite: true)
        redirect_to resource_path(resource), notice: "Đang dịch lại, tải lại trang sau khoảng một phút để xem."
      else
        redirect_to resource_path(resource), alert: "Chưa có khóa AZURE_TRANSLATOR_KEY nên chưa tự dịch được."
      end
    end

    action_item :retranslate, only: :show, if: proc { AzureTranslator.configured? } do
      link_to "Dịch lại từ tiếng Việt", url_for(action: :retranslate, id: resource.id), method: :put,
              data: { confirm: "Dịch lại sẽ thay toàn bộ bản tiếng Anh và tiếng Trung hiện có, kể cả phần đã sửa tay. Tiếp tục?" }
    end
  end
end
