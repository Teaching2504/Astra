ActiveAdmin.register_page "Dashboard" do
  menu priority: 1, label: proc { I18n.t("active_admin.dashboard") }

  content title: proc { I18n.t("active_admin.dashboard") } do
    div class: "mb-6 flex flex-col gap-1" do
      para "Xin chào, #{current_admin_user.email}", class: "text-sm text-gray-500 dark:text-gray-400"
      para "Hôm nay là #{I18n.l(Date.current, format: :long)}. Có #{Lead.pending.count} phản hồi tư vấn đang chờ gọi lại.",
           class: "font-display text-xl font-semibold text-astra-navy dark:text-white"
    end

    stats = [
      { label: "Phản hồi mới", value: Lead.pending.count, hint: "chờ gọi lại", path: admin_leads_path(scope: "pending"), tone: "bg-astra-lemon" },
      { label: "Khóa học đang hiện", value: Course.published.count, hint: "trên tổng #{Course.count} khóa", path: admin_courses_path, tone: "bg-astra-sky" },
      { label: "Bài viết đang hiện", value: Post.visible.count, hint: "hoạt động, sự kiện, tuyển dụng", path: admin_posts_path, tone: "bg-astra-lavender" },
      { label: "Lịch sắp khai giảng", value: CourseSchedule.upcoming.count, hint: "đang nhận ghi danh", path: admin_courses_path, tone: "bg-astra-mint" }
    ]

    div class: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4 mb-6" do
      stats.each do |stat|
        a href: stat[:path], class: "group block rounded-2xl #{stat[:tone]} p-5 no-underline text-astra-navy transition hover:-translate-y-0.5 hover:shadow-md" do
          div stat[:label], class: "text-sm font-medium opacity-80"
          div stat[:value].to_s, class: "mt-2 font-display text-4xl font-bold"
          div stat[:hint], class: "mt-1 text-xs opacity-70"
        end
      end
    end

    div class: "mb-6 flex flex-wrap gap-2" do
      a "+ Thêm khóa học", href: new_admin_course_path, class: "rounded-lg bg-astra-yellow px-4 py-2 text-sm font-semibold text-astra-navy no-underline hover:brightness-95"
      a "+ Đăng bài viết", href: new_admin_post_path, class: "astra-btn-navy rounded-lg bg-astra-navy px-4 py-2 text-sm font-semibold text-white no-underline hover:bg-astra-navy-dark"
      a "Sửa thông tin liên hệ", href: admin_settings_path, class: "rounded-lg border border-astra-line bg-white px-4 py-2 text-sm font-semibold text-astra-navy no-underline hover:bg-astra-ivory dark:bg-transparent dark:text-white dark:border-white/10"
    end

    div class: "grid gap-6 xl:grid-cols-5" do
      div class: "xl:col-span-3" do
        panel "Phản hồi mới cần gọi lại" do
          leads = Lead.pending.includes(course: :translations).newest.limit(8)
          if leads.any?
            table_for leads do
              column(:full_name) { |lead| link_to lead.full_name, admin_lead_path(lead), class: "font-semibold no-underline" }
              column(:phone) { |lead| link_to lead.phone, "tel:#{lead.phone}", class: "no-underline" }
              column(:course) { |lead| lead.course&.display_name || span("—", class: "text-gray-400") }
              column(:created_at) { |lead| admin_time_ago(lead.created_at) }
            end
            div class: "pt-3 text-end" do
              a "Xem tất cả phản hồi →", href: admin_leads_path, class: "text-sm font-semibold no-underline"
            end
          else
            para "Chưa có phản hồi mới. 🎉", class: "py-6 text-center text-gray-500"
          end
        end
      end

      div class: "xl:col-span-2" do
        panel "Lịch khai giảng sắp tới" do
          schedules = CourseSchedule.upcoming.includes(course: :translations).limit(6)
          if schedules.any?
            ul class: "divide-y divide-astra-line dark:divide-white/10" do
              schedules.each do |schedule|
                li class: "flex items-center gap-3 py-3" do
                  div class: "w-14 shrink-0 rounded-xl bg-astra-ivory py-1.5 text-center dark:bg-white/5" do
                    div schedule.start_date.strftime("%d"), class: "font-display text-lg font-bold leading-none text-astra-navy dark:text-white"
                    div "Th#{schedule.start_date.month}", class: "text-[11px] uppercase text-gray-500"
                  end
                  div class: "min-w-0 grow" do
                    a schedule.course.display_name, href: admin_course_path(schedule.course), class: "block truncate font-semibold no-underline"
                    div schedule.schedule_text, class: "truncate text-xs text-gray-500"
                  end
                  div admin_money(schedule.tuition_fee), class: "shrink-0 text-sm font-semibold text-astra-navy dark:text-white"
                end
              end
            end
          else
            para "Chưa có lịch khai giảng nào sắp tới.", class: "py-6 text-center text-gray-500"
          end
        end

        panel "Khóa học theo nhóm" do
          counts = Course.group(:category).count
          ul class: "space-y-2" do
            Course.categories.each_key do |category|
              li class: "flex items-center justify-between" do
                text_node admin_pill(Course, :category, category)
                span counts.fetch(category, 0).to_s, class: "font-display text-lg font-bold text-astra-navy dark:text-white"
              end
            end
          end
        end
      end
    end
  end
end
