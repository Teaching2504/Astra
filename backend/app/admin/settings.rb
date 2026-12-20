ActiveAdmin.register Setting do
  menu priority: 5

  permit_params :key, :value
  config.sort_order = "key_asc"

  filter :key
  filter :value

  index do
    id_column
    column :key
    column(:value) { |setting| setting.value.to_s.truncate(120) }
    column :updated_at
    actions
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
