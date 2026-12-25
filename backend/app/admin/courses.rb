ActiveAdmin.register Course do
  extend AdminAutoTranslation

  auto_translate

  menu priority: 3

  permit_params :slug, :category, :age_group, :status, :position, :cover_image, :cover_photo, :remove_cover_photo,
                :banner_photo, :remove_banner_photo, :intro_photo, :remove_intro_photo, :remove_gallery_photos,
                gallery_photos: [],
                translations_attributes: %i[id locale title summary intro_title description _destroy],
                schedules_attributes: [ :id, :start_date, :start_time, :end_time, :schedule_text, :tuition_fee, :status, :_destroy, { weekdays: [] } ]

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

    def create
      drop_blank_gallery
      super
    end

    def update
      drop_blank_gallery
      super
    end

    def drop_blank_gallery
      course_params = params[:course]
      return if course_params.nil? || !course_params.key?(:gallery_photos)

      course_params.delete(:gallery_photos) if Array(course_params[:gallery_photos]).compact_blank.empty?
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
      row(:banner_photo) { |course| image_tag(url_for(course.banner_photo), class: "h-32 rounded object-cover") if course.banner_photo.attached? }
      row(:intro_photo) { |course| image_tag(url_for(course.intro_photo), class: "h-32 rounded object-cover") if course.intro_photo.attached? }
      row(:gallery_photos) do |course|
        div class: "flex flex-wrap gap-2" do
          course.gallery_photos.each { |photo| span image_tag(url_for(photo), class: "h-20 rounded object-cover") }
        end
      end
      row :created_at
      row :updated_at
    end

    panel "Nội dung theo ngôn ngữ" do
      missing = ContentTranslator.missing_locales(resource)
      para "Còn thiếu nội dung: #{missing.join(', ')}. #{AzureTranslator.configured? ? 'Nếu vừa lưu, hãy tải lại trang sau khoảng một phút.' : 'Hãy bấm Sửa để nhập bản dịch.'}" if missing.any?
      table_for resource.translations.reorder(:locale) do
        column :locale
        column :title
        column :summary
        column :intro_title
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

    f.inputs "Ảnh trang chi tiết khóa học" do
      f.input :banner_photo, as: :file, hint: "Ảnh ngang ở đầu trang, nên để trống bên trái cho tên khóa học. Khoảng 1500×700"
      f.input :remove_banner_photo, as: :boolean if f.object.banner_photo.attached?
      f.input :intro_photo, as: :file, hint: "Ảnh bên cạnh phần giới thiệu chương trình"
      f.input :remove_intro_photo, as: :boolean if f.object.intro_photo.attached?
      f.input :gallery_photos, as: :file, input_html: { multiple: true, accept: "image/jpeg,image/png,image/webp" },
                               hint: "Chọn nhiều ảnh cùng lúc. Tải ảnh mới sẽ thay toàn bộ ảnh lớp học cũ"
      f.input :remove_gallery_photos, as: :boolean if f.object.gallery_photos.attached?
    end

    f.has_many :translations, heading: "Nội dung theo ngôn ngữ (bắt buộc có tiếng Việt)", allow_destroy: true, new_record: "Thêm ngôn ngữ" do |t|
      t.input :locale, as: :select, collection: Course::LOCALES, include_blank: false
      t.input :title
      t.input :summary, input_html: { rows: 3 }
      t.input :intro_title, hint: "Ví dụ: Chương Trình Joy English. Để trống sẽ dùng tên khóa học"
      t.input :description, input_html: { rows: 10 }, hint: "Mỗi đoạn cách nhau một dòng trống. 2 đoạn đầu hiện cạnh ảnh giới thiệu"
    end

    f.has_many :schedules, heading: "Lịch khai giảng và học phí", allow_destroy: true, new_record: "Thêm lịch" do |s|
      s.input :start_date, as: :string, input_html: { type: "date", value: s.object.start_date&.iso8601 }
      s.input :weekdays, as: :check_boxes, collection: I18n.t("api.schedule.weekdays", locale: :vi).zip(CourseSchedule::WEEKDAYS),
                         hint: "Chọn thứ và giờ, website tự hiện đúng ngôn ngữ khách đang chọn"
      s.input :start_time, as: :string, input_html: { type: "time" }
      s.input :end_time, as: :string, input_html: { type: "time" }
      s.input :schedule_text, required: false, hint: "Chỉ điền khi không chọn thứ ở trên. Phần tự nhập này không được dịch"
      s.input :tuition_fee, hint: "Để trống nếu muốn hiện \"Liên hệ\""
      s.input :status, as: :select, collection: CourseSchedule.enum_options(:status), include_blank: false
    end

    f.actions
  end
end
