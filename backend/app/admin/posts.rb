ActiveAdmin.register Post do
  extend AdminAutoTranslation

  auto_translate

  menu priority: 4

  permit_params :slug, :post_type, :status, :published_at, :apply_url, :cover_image, :cover_photo, :remove_cover_photo,
                translations_attributes: %i[id locale title excerpt body _destroy]

  config.sort_order = "published_at_desc"
  includes :translations

  filter :translations_title, as: :string, label: "Tiêu đề"
  filter :slug
  filter :post_type, as: :select, collection: -> { Post.enum_options(:post_type) }
  filter :status, as: :select, collection: -> { Post.enum_options(:status) }
  filter :published_at

  scope :all, default: true
  Post.post_types.each_key do |post_type|
    scope(-> { Post.human_enum(:post_type, post_type) }, post_type.to_sym)
  end

  member_action :hide, method: :put do
    resource.update!(status: "hidden")
    redirect_to resource_path, notice: "Đã ẩn bài viết."
  end

  action_item :hide, only: :show, if: proc { !resource.hidden? } do
    link_to "Ẩn bài viết", hide_admin_post_path(resource), method: :put, data: { confirm: "Ẩn bài viết này khỏi website?" }
  end

  controller do
    def build_new_resource
      super.tap { |post| post.translations.build(locale: Post::DEFAULT_LOCALE) if action_name == "new" }
    end
  end

  index do
    selectable_column
    column("Ảnh") { |post| admin_cover_thumbnail(post) }
    column("Tiêu đề") do |post|
      div class: "min-w-52" do
        link_to post.display_name, admin_post_path(post), class: "font-semibold no-underline"
      end
      div "/#{post.slug}", class: "text-xs text-gray-500"
    end
    column(:post_type) { |post| admin_pill(Post, :post_type, post.post_type) }
    column(:status) do |post|
      if post.published? && post.published_at&.future?
        status_tag "draft", label: "Hẹn giờ"
      else
        status_tag post.status, label: Post.human_enum(:status, post.status)
      end
    end
    column :published_at
    column("Ngôn ngữ") { |post| post.translations.map(&:locale).sort.join(", ") }
    actions defaults: false do |record|
      item "Sửa", edit_resource_path(record), class: "font-semibold no-underline"
      item "Xóa", resource_path(record), method: :delete, class: "font-semibold no-underline text-red-600",
                                         data: { confirm: "Xóa bài viết này?" }
    end
  end

  show do
    attributes_table do
      row :slug
      row(:post_type) { |post| admin_pill(Post, :post_type, post.post_type) }
      row(:status) { |post| status_tag post.status, label: Post.human_enum(:status, post.status) }
      row :published_at
      row :apply_url
      row(:cover_photo) { |post| admin_cover_thumbnail(post, size: "h-40 w-64") }
      row :cover_image
      row :created_at
      row :updated_at
    end

    panel "Nội dung theo ngôn ngữ" do
      missing = ContentTranslator.missing_locales(resource)
      para "Còn thiếu nội dung: #{missing.join(', ')}. #{AzureTranslator.configured? ? 'Nếu vừa lưu, hãy tải lại trang sau khoảng một phút.' : 'Hãy bấm Sửa để nhập bản dịch.'}" if missing.any?
      table_for resource.translations.reorder(:locale) do
        column :locale
        column :title
        column :excerpt
        column(:body) { |translation| strip_tags(translation.body.to_s).squish.truncate(300) }
      end
    end
  end

  form html: { multipart: true } do |f|
    f.semantic_errors(*f.object.errors.attribute_names)

    f.inputs "Thông tin chung" do
      f.input :slug, hint: "Chữ thường, số, gạch ngang. Ví dụ: hoi-thao-du-hoc-2027"
      f.input :post_type, as: :select, collection: Post.enum_options(:post_type), include_blank: false
      f.input :status, as: :select, collection: Post.enum_options(:status), include_blank: false
      f.input :published_at, as: :string,
                             input_html: { type: "datetime-local", value: f.object.published_at&.strftime("%Y-%m-%dT%H:%M") },
                             hint: "Để trống: tự lấy thời điểm bấm lưu khi chọn \"Đang hiện\". Chọn ngày tương lai để hẹn giờ đăng."
      f.input :apply_url, hint: "Chỉ dùng cho bài tuyển dụng: link biểu mẫu ứng tuyển. Để trống thì nút Ứng tuyển sẽ mở email."
      f.input :cover_photo, as: :file, hint: "JPG, PNG hoặc WEBP, tối đa 5 MB"
      f.input :remove_cover_photo, as: :boolean if f.object.cover_photo.attached?
      f.input :cover_image, hint: "Không bắt buộc: dán URL ảnh nếu không tải ảnh lên"
    end

    f.has_many :translations, heading: "Nội dung theo ngôn ngữ (bắt buộc có tiếng Việt)", allow_destroy: true, new_record: "Thêm ngôn ngữ" do |t|
      t.input :locale, as: :select, collection: Post::LOCALES, include_blank: false
      t.input :title
      t.input :excerpt, input_html: { rows: 3 }
      t.input :body, input_html: { rows: 12, data: { rich_editor: true } }
    end

    f.actions
  end
end
