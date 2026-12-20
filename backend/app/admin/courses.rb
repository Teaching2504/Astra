ActiveAdmin.register Course do
  menu priority: 3

  permit_params :slug, :category, :age_group, :status, :position, :cover_image, :cover_photo, :remove_cover_photo,
                translations_attributes: %i[id locale title summary description _destroy],
                schedules_attributes: %i[id start_date schedule_text tuition_fee status _destroy]

  config.sort_order = "position_asc"
  includes :translations

  filter :translations_title, as: :string, label: "Tên khóa học"
  filter :slug
  filter :category, as: :select, collection: -> { Course.enum_options(:category) }
  filter :status, as: :select, collection: -> { Course.enum_options(:status) }

  scope :all, default: true
  Course.statuses.each_key do |status|
    scope(-> { Course.human_enum(:status, status) }, status.to_sym)
  end

  member_action :hide, method: :put do
    resource.update!(status: "hidden")
    redirect_to resource_path, notice: "Đã ẩn khóa học."
  end

  action_item :hide, only: :show, if: proc { !resource.hidden? } do
    link_to "Ẩn khóa học", hide_admin_course_path(resource), method: :put, data: { confirm: "Ẩn khóa học này khỏi website?" }
  end

  controller do
    def build_new_resource
      super.tap { |course| course.translations.build(locale: Course::DEFAULT_LOCALE) if action_name == "new" }
    end

    def destroy
      if resource.destroy
        redirect_to collection_path, notice: "Đã xóa khóa học."
      else
        redirect_to resource_path, alert: "Khóa học đang có lịch khai giảng nên không xóa được. Hãy dùng nút \"Ẩn khóa học\"."
      end
    end
  end

  index do
    selectable_column
    column("Ảnh") { |course| admin_cover_thumbnail(course) }
    column("Tên khóa học") do |course|
      div class: "min-w-52" do
        link_to course.display_name, admin_course_path(course), class: "font-semibold no-underline"
      end
      div "/#{course.slug}", class: "text-xs text-gray-500"
    end
    column(:category) { |course| admin_pill(Course, :category, course.category) }
    column :age_group
    column(:status) { |course| status_tag course.status, label: Course.human_enum(:status, course.status) }
    column :position
    column("Ngôn ngữ") { |course| course.translations.map(&:locale).sort.join(", ") }
    actions defaults: false do |record|
      item "Sửa", edit_resource_path(record), class: "font-semibold no-underline"
      item "Xóa", resource_path(record), method: :delete, class: "font-semibold no-underline text-red-600",
                                         data: { confirm: "Xóa khóa học này?" }
    end
  end

  show do
    attributes_table do
      row :slug
      row(:category) { |course| admin_pill(Course, :category, course.category) }
      row :age_group
      row(:status) { |course| status_tag course.status, label: Course.human_enum(:status, course.status) }
      row :position
      row(:cover_photo) { |course| admin_cover_thumbnail(course, size: "h-40 w-64") }
      row :cover_image
      row :created_at
      row :updated_at
    end

    panel "Nội dung theo ngôn ngữ" do
      table_for resource.translations.reorder(:locale) do
        column :locale
        column :title
        column :summary
        column(:description) { |translation| translation.description.to_s.truncate(200) }
      end
    end

    panel "Lịch khai giảng" do
      table_for resource.schedules.order(:start_date) do
        column :start_date
        column :schedule_text
        column(:tuition_fee) { |schedule| admin_money(schedule.tuition_fee) }
        column(:status) { |schedule| status_tag schedule.status, label: CourseSchedule.human_enum(:status, schedule.status) }
      end
    end
  end

  form html: { multipart: true } do |f|
    f.semantic_errors(*f.object.errors.attribute_names)

    f.inputs "Thông tin chung" do
      f.input :slug, hint: "Chữ thường, số, gạch ngang. Ví dụ: ielts → /khoa-hoc/ielts"
      f.input :category, as: :select, collection: Course.enum_options(:category), include_blank: false
      f.input :age_group, hint: "Ví dụ: 4-12"
      f.input :status, as: :select, collection: Course.enum_options(:status), include_blank: false
      f.input :position, hint: "Số nhỏ hiện trước"
      f.input :cover_photo, as: :file, hint: "JPG, PNG hoặc WEBP, tối đa 5 MB"
      f.input :remove_cover_photo, as: :boolean if f.object.cover_photo.attached?
      f.input :cover_image, hint: "Không bắt buộc: dán URL ảnh nếu không tải ảnh lên"
    end

    f.has_many :translations, heading: "Nội dung theo ngôn ngữ (bắt buộc có tiếng Việt)", allow_destroy: true, new_record: "Thêm ngôn ngữ" do |t|
      t.input :locale, as: :select, collection: Course::LOCALES, include_blank: false
      t.input :title
      t.input :summary, input_html: { rows: 3 }
      t.input :description, input_html: { rows: 8 }
    end

    f.has_many :schedules, heading: "Lịch khai giảng và học phí", allow_destroy: true, new_record: "Thêm lịch" do |s|
      s.input :start_date, as: :string, input_html: { type: "date", value: s.object.start_date&.iso8601 }
      s.input :schedule_text, hint: "Ví dụ: Thứ 2 – 4 – 6, 18:00 – 19:30"
      s.input :tuition_fee, hint: "Để trống nếu muốn hiện \"Liên hệ\""
      s.input :status, as: :select, collection: CourseSchedule.enum_options(:status), include_blank: false
    end

    f.actions
  end
end
