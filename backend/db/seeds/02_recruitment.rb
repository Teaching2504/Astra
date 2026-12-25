html_list = lambda do |items|
  rows = items.map do |item|
    next "<li>#{item}</li>" unless item.is_a?(Array)

    "<li>#{item.first}#{html_list.call(item.drop(1))}</li>"
  end
  "<ul>#{rows.join}</ul>"
end

html_sections = lambda do |sections|
  sections.map do |section|
    note = section[:note] ? "<p><em>#{section[:note]}</em></p>" : ""
    "<h3>#{section[:title]}</h3>#{note}#{html_list.call(section[:items])}"
  end.join
end

job_posts = [
  {
    slug: "giao-vien-ban-ngu-toan-thoi-gian", published_at: "2023-11-18 15:16",
    apply_url: "https://docs.google.com/forms/d/15_5xYj9O4WyqCtwUyKZ5DQoGE3Cwtn5xF3aOdstWSIU/viewform",
    translations: {
      vi: {
        title: "Giáo viên bản ngữ toàn thời gian",
        excerpt: "Chuẩn bị và giảng dạy các bài học mang tính giao tiếp cho trẻ em, thiếu niên và các chương trình khác theo tiêu chuẩn của Trung tâm Astra.",
        body: html_sections.call([
          { title: "Mô tả công việc", items: [
            "Chuẩn bị và giảng dạy các bài học mang tính giao tiếp cho trẻ em, thiếu niên và các chương trình khác theo tiêu chuẩn của Trung tâm Astra",
            "Điều chỉnh và phát triển các phương pháp giảng dạy nhằm đảm bảo học sinh yêu thích hành trình học tập của mình",
            "Thực hiện các công việc liên quan đến giáo dục với Bộ phận Học thuật, bao gồm nhưng không giới hạn ở tài liệu, giáo trình, hoạt động ngoại khóa",
            "Cung cấp phản hồi mang tính xây dựng và tích cực cho học sinh về các bài làm",
            "Hỗ trợ kiểm tra xếp lớp và phân lớp cho học sinh",
            "Tham gia các buổi họp, chia sẻ, phổ biến chương trình",
            "Hỗ trợ các hoạt động marketing và quảng bá",
            "Duy trì mối quan hệ tốt với học sinh và đồng nghiệp"
          ] },
          { title: "Yêu cầu công việc", items: [
            "Trình độ tiếng Anh: Bản ngữ hoặc gần như bản ngữ",
            "Tốt nghiệp Đại học trở lên",
            "Có chứng chỉ CELTA/TESOL/TEFL hoặc tương đương",
            "Yêu thích công việc giảng dạy trẻ em và thiếu niên",
            "Ứng viên phải có visa Việt Nam",
            "Có lý lịch tư pháp rõ ràng"
          ] },
          { title: "Phúc lợi", note: "(tham khảo, áp dụng tùy theo điều kiện và tình huống cụ thể)", items: [
            "Hỗ trợ trợ giảng cho các lớp trẻ em",
            "Hỗ trợ xin visa và giấy phép lao động",
            "Đánh giá hiệu suất hàng năm, xét tăng lương và thưởng nhằm ghi nhận đóng góp của giáo viên",
            "Hỗ trợ di chuyển: vé máy bay một chiều (áp dụng cho ứng viên ngoài Việt Nam và cam kết làm việc tối thiểu 1 năm)",
            "Cung cấp chỗ ở (căn hộ ở chung)",
            "Lớp học tiếng Việt miễn phí",
            "Bảo hiểm y tế (áp dụng với hợp đồng 1 năm)",
            "Thưởng cuối năm"
          ] }
        ])
      },
      en: {
        title: "Full-time Native Teachers",
        excerpt: "To prepare and deliver communicative lessons for kids, teenagers and other programs to the standards set by Astra Center.",
        body: html_sections.call([
          { title: "Job description", items: [
            "To prepare and deliver communicative lessons for kids, teenagers and other programs to the standards set by Astra Center",
            "To adjust and develop strategies to ensure success in helping students enjoy their journey of learning",
            "To work on other education-related tasks with our Academic Department, including but not limited to, materials, curriculum, extra-curricular activities",
            "To give students constructive and positive feedback on any completed work",
            "To assist in the placement testing and classroom allocations of all students",
            "To participate in program briefings/meetings/sharing sessions",
            "To support marketing and promotional activities",
            "To maintain good relationships with customers and colleagues"
          ] },
          { title: "Job requirements", items: [
            "English proficiency level: Native or Native-like",
            "Bachelor’s degree or higher",
            "CELTA/TESOL/TEFL Certificate or equivalent",
            "Love working with kids and teenagers",
            "Applicants must hold Vietnamese Visa",
            "A clean background check"
          ] },
          { title: "Benefits", note: "(for reference and future uses or whenever it suits the conditions and situations)", items: [
            "Support from teaching assistants for young learner classes",
            "Visa &amp; Work permit support",
            "Yearly performance evaluation, salary review and reward will be executed to recognize teachers’ contribution",
            "Relocation support: single flight ticket (for candidates outside Vietnam and guarantee to work exclusively for at least a year.)",
            "Accommodation (Shared Apartment)",
            "Vietnamese language classes",
            "Health insurance (for 1 year contract)",
            "Yearly bonus"
          ] }
        ]) + '<p>Send your CV and documents to email: <a href="mailto:teaching@astra.edu.vn">teaching@astra.edu.vn</a></p>'
      }
    }
  },
  {
    slug: "tro-giang-lop-thieu-nhi", published_at: "2023-11-18 15:15",
    apply_url: "https://docs.google.com/forms/d/149zLuMd6Nct5h64vHqAWvSl-UNKriAPFC8bAhz3C2Ow/viewform",
    translations: {
      vi: {
        title: "Trợ giảng (Kids - Lớp thiếu nhi)",
        excerpt: "Trở thành bạn đồng hành và hỗ trợ học viên trong việc học.",
        body: html_sections.call([
          { title: "Mô tả công việc", items: [
            "Trở thành bạn đồng hành và hỗ trợ học viên trong việc học",
            "Chuẩn bị các dụng cụ giảng dạy hỗ trợ Giáo viên Tiếng Anh",
            "Đón / Trả học viên lên lớp và ra về",
            "Thực hiện các công tác hỗ trợ học viên và giữ trật tự trong lớp học",
            "Chấm bài tập, bài thi, lên điểm của lớp học",
            "Bám sát, cập nhật, theo dõi tình hình học tập của từng học viên trong lớp học",
            "Đảm bảo an toàn cho học viên trong giờ học và giờ nghỉ",
            "Phối hợp, hỗ trợ Giáo viên trong lớp học nhằm đảm bảo chất lượng đào tạo",
            "Phối hợp, hỗ trợ nhân viên bộ phận Đào tạo tổ chức các kỳ thi giữa, cuối khóa",
            "Chịu trách nhiệm việc dạy phụ đạo, ôn bài cho học viên"
          ] },
          { title: "Yêu cầu công việc", items: [
            "Thuộc các chuyên ngành: sinh viên chuyên ngành ngôn ngữ Anh, sư phạm Anh, hoặc các chuyên ngành khác nhưng đam mê, yêu thích và có năng lực trợ giảng tiếng Anh",
            "Vi tính: Sử dụng vi tính văn phòng cơ bản",
            [ "Kỹ năng:", "Kỹ năng truyền đạt thông tin", "Kỹ năng giao tiếp thuyết phục" ],
            "Ngoại ngữ: Tiếng Anh giao tiếp lưu loát, phát âm tiếng Anh chuẩn xác",
            "Có kinh nghiệm gia sư cho trẻ em và thanh thiếu niên là một lợi thế"
          ] }
        ])
      },
      en: {
        title: "Teaching Assistant (Kids)",
        excerpt: "Be a companion to students and help them with studying.",
        body: html_sections.call([
          { title: "Job description", items: [
            "Be a companion to students and help them with studying",
            "Prepare learning tools to support the teachers in class",
            "Make sure the students arrive and leave the class safely",
            "Support the students and maintain the class’s order and behavior",
            "Grade the students’ homework, test and update their grade and performance",
            "Follow and make strict observation each and every student’s progress to update the report for every course",
            "Ensure student’s safety during class time and break time",
            "Co-operate and support the teachers in order to ensure certain teaching and learning quality",
            "Co-operate and support the Academic department staff to organize mid-term and final tests",
            "Be responsible for students’ revision and tutoring sessions"
          ] },
          { title: "Job requirements", items: [
            "Be a university/College student majoring in: English Linguistic, English Pedagogy or other majors but are passionate about teaching English and capable of assisting English Teachers in class",
            "Computer skill: Basic office computer skills",
            [ "Other skills:", "Information-exchanging skills", "Communicating for persuasion" ],
            "Language: Fluent communicative English, precise English Pronunciation",
            "Have experience in teaching or tutoring young learners is a plus"
          ] }
        ])
      }
    }
  },
  {
    slug: "giao-vien-ielts", published_at: "2023-11-18 15:14",
    apply_url: "https://docs.google.com/forms/d/1Zrh6mbNT0hgGWoKC9z0N-NDtV-jBi-20QAQTCNDgEBQ/viewform",
    translations: {
      vi: {
        title: "Giáo viên IELTS",
        excerpt: "Nắm bắt tâm lý lứa tuổi và có phương pháp dạy phù hợp cho từng trình độ khác nhau.",
        body: html_sections.call([
          { title: "Mô tả công việc", items: [
            "Nắm bắt tâm lý lứa tuổi và có phương pháp dạy phù hợp cho từng trình độ khác nhau",
            "Nắm vững và có kinh nghiệm giảng dạy các kỹ năng trong bài thi IELTS",
            "Duy trì các tiêu chuẩn giảng dạy đúng với chuẩn mực và quy định của trung tâm",
            "Báo cáo đánh giá năng lực của học viên theo quy định được trung tâm đề ra",
            "Phối hợp với trung tâm để nâng cao trải nghiệm của học viên",
            "Sẵn sàng tham gia các buổi thảo luận, dự giờ, lớp đào tạo, hội thảo và các hoạt động khác của trung tâm",
            "Thường xuyên cập nhật xu hướng đề thi và những thay đổi của bài thi IELTS"
          ] },
          { title: "Yêu cầu ứng viên", items: [
            "Tốt nghiệp Đại học chuyên ngành ngôn ngữ Anh/sư phạm Anh",
            "Có ít nhất 01 năm kinh nghiệm giảng dạy IELTS",
            "Yêu cầu ứng viên có kĩ năng phát âm chuẩn xác",
            "Đạt tối thiểu 7.5 trong kì thi IELTS",
            "Có thời gian vào các buổi tối trong tuần và cuối tuần",
            "Tràn đầy năng lượng và sự nhiệt tình"
          ] }
        ])
      },
      en: {
        title: "Teachers for IELTS Program",
        excerpt: "Able to grasp the psychological development of certain age-groups and teach at appropriate levels of difficulty.",
        body: html_sections.call([
          { title: "Job description", items: [
            "Able to grasp the psychological development of certain age-groups and teach at appropriate levels of difficulty",
            "Thoroughly grasp and experienced in teaching the IELTS skillsets",
            "Maintain teaching standard in line with The Center’s",
            "Provide feedback based on the policies and guidelines provided by the center",
            "Work with the Center to encourage students’ learning experience",
            "Participate in program briefings, peer observations, sharing sessions and workshops",
            "Frequently self-update on the latest IELTS exam trends and changes"
          ] },
          { title: "Job requirements", items: [
            "Preferably a diploma from a pedagogical/foreign language school",
            "Have at least one year of experience in teaching IELTS",
            "Precision in Pronunciation is a MUST",
            "Minimum of 7.5 on the IELTS exam",
            "Weekday evenings and weekend availability",
            "A great deal of energy and enthusiasm"
          ] }
        ])
      }
    }
  },
  {
    slug: "astra-tuyen-dung", published_at: "2025-08-24 10:00", apply_url: nil,
    translations: {
      vi: {
        title: "ASTRA tuyển dụng",
        excerpt: "Trung tâm Ngoại ngữ & Tin học ASTRA tuyển dụng.",
        body: "<h3>📌 Vị trí</h3>" \
              "#{html_list.call([ "Giáo viên Nước ngoài", "Giáo viên Tiếng Anh (người Việt)", "Giáo viên Tiếng Trung", "Trợ giảng" ])}" \
              "<p>👉 Môi trường làm việc chuyên nghiệp – năng động – nhiều cơ hội phát triển.</p>" \
              '<p>📩 Gửi CV: <a href="mailto:hr@astra.edu.vn">hr@astra.edu.vn</a><br>📞 Liên hệ: <a href="tel:0909911922">0909.911.922</a></p>' \
              "<p>✨ Ứng tuyển ngay hôm nay để gia nhập đội ngũ ASTRA!</p>"
      },
      en: {
        title: "We’re Hiring",
        excerpt: "ASTRA Center for Foreign Languages & IT – We’re Hiring!",
        body: "<h3>📌 Positions available</h3>" \
              "#{html_list.call([ "Foreign English Teachers", "Vietnamese English Teachers", "Chinese Language Teachers", "Teaching Assistants" ])}" \
              "<p>👉 A professional and dynamic working environment with plenty of growth opportunities.</p>" \
              '<p>📩 Send your CV to: <a href="mailto:hr@astra.edu.vn">hr@astra.edu.vn</a><br>📞 Contact: <a href="tel:0909911922">0909.911.922</a></p>' \
              "<p>✨ Apply today and become a part of the ASTRA team!</p>"
      }
    }
  }
]

job_posts.each do |data|
  post = Post.find_or_initialize_by(slug: data[:slug])
  post.assign_attributes(post_type: "recruitment", status: "published", apply_url: data[:apply_url],
                         published_at: Time.zone.parse(data[:published_at]))

  data[:translations].each do |locale, attributes|
    translation = post.translations.find { |item| item.locale == locale.to_s } ||
                  post.translations.build(locale: locale.to_s)
    translation.assign_attributes(attributes)
  end

  post.save!
  shared_poster = post.cover_photo.attached? && post.cover_photo.filename.to_s == "recruitment.jpg"
  post.cover_photo.purge if shared_poster && post.slug != "astra-tuyen-dung"
end

puts "Recruitment posts: #{Post.recruitment.count}"
