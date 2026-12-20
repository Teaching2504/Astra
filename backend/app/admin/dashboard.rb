ActiveAdmin.register_page "Dashboard" do
  menu priority: 1, label: proc { I18n.t("active_admin.dashboard") }

  content title: proc { I18n.t("active_admin.dashboard") } do
    div class: "grid gap-4 md:grid-cols-4 mb-6" do
      [
        [ "Phản hồi mới", Lead.pending.count, admin_leads_path(scope: "pending") ],
        [ "Khóa học đang hiện", Course.published.count, admin_courses_path ],
        [ "Bài viết đang hiện", Post.visible.count, admin_posts_path ],
        [ "Lịch sắp khai giảng", CourseSchedule.upcoming.count, admin_courses_path ]
      ].each do |label, count, path|
        a href: path, class: "block rounded-lg border border-gray-200 dark:border-gray-700 p-4 hover:bg-gray-50 dark:hover:bg-gray-800" do
          div label, class: "text-sm text-gray-500 dark:text-gray-400"
          div count.to_s, class: "mt-1 text-3xl font-bold"
        end
      end
    end

    panel "Phản hồi mới nhất" do
      table_for Lead.pending.includes(course: :translations).newest.limit(10) do
        column(:full_name) { |lead| link_to lead.full_name, admin_lead_path(lead) }
        column :phone
        column(:course) { |lead| lead.course&.display_name }
        column :created_at
      end
    end
  end
end
