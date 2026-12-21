ActiveAdmin.register User do
  menu priority: 5

  actions :index, :show, :destroy
  config.sort_order = "created_at_desc"

  scope :all, default: true
  User.statuses.each_key do |status|
    scope(-> { User.human_enum(:status, status) }, status.to_sym)
  end

  filter :full_name
  filter :email
  filter :phone
  filter :status, as: :select, collection: -> { User.enum_options(:status) }
  filter :created_at
  filter :last_sign_in_at

  { lock: "locked", unlock: "active" }.each do |action, status|
    config.add_batch_action(action, "Chuyển sang: #{User.human_enum(:status, status)}") do |ids|
      batch_action_collection.where(id: ids).find_each { |user| user.update!(status: status) }
      redirect_to collection_path, notice: "Đã cập nhật #{ids.size} người dùng."
    end
  end

  member_action :lock, method: :put do
    resource.update!(status: "locked")
    redirect_to resource_path, notice: "Đã khóa tài khoản và đăng xuất khỏi mọi thiết bị."
  end

  member_action :unlock, method: :put do
    resource.update!(status: "active")
    redirect_to resource_path, notice: "Đã mở khóa tài khoản."
  end

  action_item :toggle_lock, only: :show do
    if resource.active?
      link_to "Khóa tài khoản", lock_admin_user_path(resource), method: :put, class: "action-item-button",
                                                                data: { confirm: "Khóa tài khoản này? Người dùng sẽ bị đăng xuất." }
    else
      link_to "Mở khóa tài khoản", unlock_admin_user_path(resource), method: :put, class: "action-item-button"
    end
  end

  index do
    selectable_column
    column(:full_name, sortable: :full_name) { |user| link_to user.full_name, admin_user_path(user), class: "font-semibold no-underline" }
    column :email
    column(:phone) { |user| user.phone && link_to(user.phone, "tel:#{user.phone}", class: "no-underline whitespace-nowrap") }
    column(:status) { |user| status_tag user.status, label: User.human_enum(:status, user.status) }
    column(:last_sign_in_at, sortable: :last_sign_in_at) { |user| user.last_sign_in_at && admin_time_ago(user.last_sign_in_at) }
    column(:created_at, sortable: :created_at) { |user| admin_time_ago(user.created_at) }
    actions defaults: false do |record|
      item "Xem", resource_path(record), class: "font-semibold no-underline"
      item "Xóa", resource_path(record), method: :delete, class: "font-semibold no-underline text-red-600",
                                         data: { confirm: "Xóa tài khoản này? Không thể hoàn tác." }
    end
  end

  show do
    attributes_table do
      row :full_name
      row :email
      row(:phone) { |user| user.phone && link_to(user.phone, "tel:#{user.phone}") }
      row :locale
      row(:status) { |user| status_tag user.status, label: User.human_enum(:status, user.status) }
      row :last_sign_in_at
      row(:sessions) { |user| "#{user.sessions.alive.count} thiết bị đang đăng nhập" }
      row :created_at
      row :updated_at
    end
  end
end
