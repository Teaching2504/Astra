module AdminHelper
  def rich_editor_ready?
    %w[rich_editor.js ckeditor5/ckeditor5.js ckeditor5/vi.js ckeditor5/ckeditor5.css].all? do |path|
      Rails.application.assets.load_path.find(path).present?
    end
  end

  def admin_locale_names(locales)
    locales.map { |locale| t("languages.#{locale}", locale: :vi) }.join(", ")
  end

  def admin_translation_inputs(form, &block)
    record = form.object
    available = GeminiTranslator.configured?
    missing = ContentTranslator.missing_locales(record)
    record.translation_mode = params[:translation_mode] if Translatable::TRANSLATION_MODES.include?(params[:translation_mode])
    record.translation_mode ||= record.new_record? || missing.any? ? "ai" : "manual"
    record.translation_mode = "manual" unless available

    form.inputs "Nội dung theo ngôn ngữ" do
      form.input :translation_mode, as: :radio, required: false,
                 collection: [ [ "Đã có bản dịch: tự nhập 4 ngôn ngữ", "manual" ],
                               [ "Chưa có bản dịch: nhờ AI dịch từ tiếng Việt", "ai", { disabled: !available } ] ],
                 hint: available ? "AI dịch phần còn thiếu và phần tiếng Việt vừa sửa khi bấm lưu. Nếu hết lượt dịch, trang sẽ báo để bạn tự nhập." : AdminAutoTranslation::MISSING_KEY
    end

    record.form_translations.each do |translation|
      form.inputs admin_locale_names([ translation.locale ]), for: [ :translations, translation ], class: "inputs translation-panel",
                  data: { translation_locale: translation.locale, missing: missing.include?(translation.locale) } do |fields|
        fields.input :locale, as: :hidden
        block.call(fields)
      end
    end
    nil
  end

  def admin_cover_thumbnail(record, size: "h-11 w-16")
    url = record.cover_photo.attached? ? url_for(record.cover_photo) : record.cover_image.presence
    return image_tag(url, alt: "", loading: "lazy", class: "#{size} rounded-lg object-cover ring-1 ring-black/5") if url

    content_tag(:div, record.display_name.to_s.first.to_s.upcase,
                class: "#{size} grid place-items-center rounded-lg bg-astra-sky font-display font-bold text-astra-navy")
  end

  def admin_money(amount)
    return "Liên hệ" if amount.nil?

    number_to_currency(amount, unit: "đ", precision: 0, delimiter: ".", format: "%n %u")
  end

  def admin_pill(model, attribute, value)
    content_tag(:span, model.human_enum(attribute, value), class: "astra-pill astra-pill-#{value}")
  end

  def admin_time_ago(time)
    content_tag(:span, "#{time_ago_in_words(time)} trước", title: l(time, format: :long), class: "whitespace-nowrap")
  end
end
