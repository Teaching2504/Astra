module AdminHelper
  def rich_editor_ready?
    %w[rich_editor.js ckeditor5/ckeditor5.js ckeditor5/vi.js ckeditor5/ckeditor5.css].all? do |path|
      Rails.application.assets.load_path.find(path).present?
    end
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
