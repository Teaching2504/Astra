ActiveAdmin.register Setting do
  menu priority: 5

  permit_params :key, :value
  config.sort_order = "key_asc"

  filter :key
  filter :value

  index do
    column :key
    column(:value) { |setting| setting.value.to_s.truncate(120) }
    column :updated_at
    actions defaults: false do |record|
      item "Sửa", edit_resource_path(record), class: "font-semibold no-underline"
      item "Xóa", resource_path(record), method: :delete, class: "font-semibold no-underline text-red-600",
                                         data: { confirm: "Xóa cài đặt này?" }
    end
  end

  form do |f|
    f.semantic_errors
    f.inputs do
      f.input :key, hint: "Chữ thường, số, gạch dưới. Ví dụ: hotline, facebook_url"
      f.input :value, input_html: { rows: 3 }
    end
    f.actions
  end
end
