ActiveAdmin.register Lead do
  menu priority: 2

  actions :index, :show, :edit, :update, :destroy
  permit_params :status
  config.sort_order = "created_at_desc"

  scope :all, default: true
  Lead.statuses.each_key do |status|
    scope(-> { Lead.human_enum(:status, status) }, status.to_sym)
  end

  filter :full_name
  filter :phone
  filter :email
  filter :message
  filter :course, collection: -> { Course.includes(:translations).ordered.map { |course| [ course.display_name, course.id ] } }
  filter :status, as: :select, collection: -> { Lead.enum_options(:status) }
  filter :source, as: :select, collection: -> { Lead.enum_options(:source) }
  filter :created_at

  includes course: :translations

  Lead.statuses.each_key do |status|
    config.add_batch_action(:"mark_#{status}", "Chuyển sang: #{Lead.human_enum(:status, status)}") do |ids|
      batch_action_collection.where(id: ids).update_all(status: status, updated_at: Time.current)
      redirect_to collection_path, notice: "Đã cập nhật #{ids.size} phản hồi."
    end
  end

  index do
    selectable_column
    column(:full_name, sortable: :full_name) { |lead| link_to lead.full_name, admin_lead_path(lead), class: "font-semibold no-underline" }
    column(:phone) { |lead| link_to lead.phone, "tel:#{lead.phone}", class: "no-underline whitespace-nowrap" }
    column :email
    column(:course) { |lead| lead.course&.display_name }
    column(:message) do |lead|
      if lead.message.present?
        content_tag :span, truncate(lead.message, length: 60), title: lead.message, class: "block max-w-[16rem]"
      else
        content_tag :span, "—", class: "text-gray-400"
      end
    end
    column(:status) { |lead| status_tag lead.status, label: Lead.human_enum(:status, lead.status) }
    column(:source) { |lead| Lead.human_enum(:source, lead.source) }
    column(:created_at, sortable: :created_at) { |lead| admin_time_ago(lead.created_at) }
    actions defaults: false do |record|
      item "Sửa", edit_resource_path(record), class: "font-semibold no-underline"
      item "Xóa", resource_path(record), method: :delete, class: "font-semibold no-underline text-red-600",
                                         data: { confirm: "Xóa phản hồi này?" }
    end
  end

  show do
    attributes_table do
      row :full_name
      row(:phone) { |lead| link_to lead.phone, "tel:#{lead.phone}" }
      row :email
      row(:course) { |lead| lead.course&.display_name }
      row(:message) { |lead| lead.message.present? ? simple_format(lead.message) : "—" }
      row :locale
      row(:source) { |lead| Lead.human_enum(:source, lead.source) }
      row(:status) { |lead| status_tag lead.status, label: Lead.human_enum(:status, lead.status) }
      row :created_at
      row :updated_at
    end
  end

  form do |f|
    f.semantic_errors
    f.inputs do
      f.input :status, as: :select, collection: Lead.enum_options(:status), include_blank: false
    end
    f.actions
  end
end
