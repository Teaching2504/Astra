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
    id_column
    column :full_name
    column :phone
    column :email
    column(:course) { |lead| lead.course&.display_name }
    column(:status) { |lead| status_tag Lead.human_enum(:status, lead.status), class: lead.status }
    column(:source) { |lead| Lead.human_enum(:source, lead.source) }
    column :locale
    column :created_at
    actions
  end

  show do
    attributes_table do
      row :full_name
      row :phone
      row :email
      row(:course) { |lead| lead.course&.display_name }
      row :message
      row :locale
      row(:source) { |lead| Lead.human_enum(:source, lead.source) }
      row(:status) { |lead| status_tag Lead.human_enum(:status, lead.status), class: lead.status }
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
