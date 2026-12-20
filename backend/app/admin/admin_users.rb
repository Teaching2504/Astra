ActiveAdmin.register AdminUser do
  menu priority: 6

  actions :index, :show, :edit, :update
  permit_params :email, :password, :password_confirmation

  filter :email

  controller do
    def update
      if params.dig(:admin_user, :password).blank?
        params[:admin_user].delete(:password)
        params[:admin_user].delete(:password_confirmation)
      end

      super do |success, _failure|
        success.html do
          bypass_sign_in(resource) if resource == current_admin_user
          redirect_to admin_admin_user_path(resource), notice: "Đã cập nhật tài khoản."
        end
      end
    end
  end

  index do
    id_column
    column :email
    column :created_at
    actions
  end

  show do
    attributes_table do
      row :email
      row :created_at
      row :updated_at
    end
  end

  form do |f|
    f.semantic_errors
    f.inputs do
      f.input :email
      f.input :password, hint: "Để trống nếu không đổi. Tối thiểu 12 ký tự."
      f.input :password_confirmation
    end
    f.actions
  end
end
