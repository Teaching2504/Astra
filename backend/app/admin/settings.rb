ActiveAdmin.register Setting do
  menu priority: 5

  permit_params :key, :value, translations_attributes: %i[id locale value _destroy]
  includes :translations
  config.sort_order = "key_asc"

  filter :key
  filter :value

  index do
    column :key
    column(:value) { |setting| setting.value.to_s.truncate(120) }
    column("Bản dịch") { |setting| setting.translations.map(&:locale).sort.join(", ") }
    column :updated_at
    actions defaults: false do |record|
      item "Sửa", edit_resource_path(record), class: "font-semibold no-underline"
      item "Xóa", resource_path(record), method: :delete, class: "font-semibold no-underline text-red-600",
                                         data: { confirm: "Xóa cài đặt này?" }
    end
  end

  show do
    attributes_table do
      row :key
      row :value
      row :updated_at
    end

    panel "Bản dịch" do
      table_for resource.translations.order(:locale) do
        column :locale
        column :value
      end
    end
  end

  form do |f|
    f.semantic_errors
    f.inputs do
      f.input :key, hint: "Chữ thường, số, gạch dưới. Ví dụ: hotline, facebook_url"
      f.input :value, input_html: { rows: 3 }, hint: "Bản tiếng Việt, cũng dùng cho ngôn ngữ chưa có bản dịch"
    end
    f.has_many :translations, heading: "Bản dịch (chỉ cần cho địa chỉ, tên công ty, tên trung tâm)", allow_destroy: true, new_record: "Thêm ngôn ngữ" do |t|
      t.input :locale, as: :select, collection: SettingTranslation::TRANSLATED_LOCALES, include_blank: false
      t.input :value, input_html: { rows: 3 }
    end
    f.actions
  end
end
