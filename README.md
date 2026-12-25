# ASTRA – Website Trung tâm Ngoại ngữ ASTRA

![Ruby](https://img.shields.io/badge/Ruby-4.0-CC342D?logo=ruby&logoColor=white)
![Rails](https://img.shields.io/badge/Rails-8.1-D30001?logo=rubyonrails&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white)
![ActiveAdmin](https://img.shields.io/badge/ActiveAdmin-4.0-101F6B)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![i18next](https://img.shields.io/badge/i18next-vi%20%7C%20en%20%7C%20zh--Hans%20%7C%20zh--Hant-26A69A?logo=i18next&logoColor=white)
![Claude](https://img.shields.io/badge/Chatbot-Claude-D97757?logo=anthropic&logoColor=white)
![Tests](https://img.shields.io/badge/tests-138%20passed-2EA44F)

Làm lại website **Trung tâm Ngoại ngữ ASTRA** (Công ty TNHH Giáo dục Đào tạo GIANTS) – website cũ: <https://astra.edu.vn/>.

Dự án thực tập (10 tuần, 05/10/2026 – 13/12/2026), Khoa Công nghệ Thông tin – Trường Đại học Mở TP.HCM.

## Website chạy thử

| Địa chỉ | Nội dung |
|---|---|
| <https://astra.genailab.vn> | Website ASTRA bản mới (chạy thử) |
| <https://astra.genailab.vn/admin> | Trang quản trị (cần tài khoản quản trị) |
| <https://astra.genailab.vn/api/v1/courses> | API trả danh sách khóa học dạng JSON |

Tên miền chính <https://astra.edu.vn/> vẫn đang chạy website cũ.

## Tiến độ

Cập nhật ngày 25/12/2026.

| Bước | Nội dung | Trạng thái |
|---|---|---|
| 1 | Cơ sở dữ liệu MySQL: migration + dữ liệu mẫu (seed) | ✅ Xong |
| 2 | API Rails `/api/v1`: khóa học, lịch khai giảng, bài viết, tìm kiếm, cài đặt, biểu mẫu tư vấn (kiểm tra dữ liệu, giới hạn số lần gửi) | ✅ Xong |
| 3 | Trang quản trị `/admin` (ActiveAdmin + Devise), giao diện theo màu ASTRA, chế độ Sáng/Tối | ✅ Xong |
| 4 | Frontend React + Vite: trang chủ, Về ASTRA, khóa học (lọc nhóm, tìm kiếm, tải thêm) và chi tiết khóa học + lịch khai giảng, hoạt động, tuyển dụng, bài viết, liên hệ, tìm kiếm, đăng nhập / đăng ký người dùng (`/dang-nhap`, `/dang-ky`, chế độ khách), 4 ngôn ngữ, Sáng/Tối | ✅ Xong các trang chính, đang chỉnh giao diện và bổ sung nội dung |
| 5 | Chatbot (`POST /api/v1/chat`): gọi Claude qua Rails khi có khóa API, tự trả lời theo dữ liệu khi không có; khung chat trên website | ✅ Xong (web chạy thử chưa gắn khóa API nên trả lời theo dữ liệu) |
| 6 | Đưa lên máy chủ: Ubuntu 24.04, Nginx, HTTPS, tự sao lưu mỗi đêm (hướng dẫn ở [deploy/README.md](deploy/README.md)) | ✅ Xong, chạy thử từ 24/12/2026 |
| 7 | Hiệu ứng nâng cao GSAP / Three.js | ⏳ Chưa làm (hiệu ứng hiện tại dùng CSS và SVG) |

Việc còn lại:

- Hỏi trung tâm các vị trí tuyển dụng còn nhận hồ sơ không, và mở quyền xem 3 Google Form ứng tuyển (hiện yêu cầu đăng nhập).
- Nhờ giáo viên tiếng Trung của trung tâm đọc lại bản dịch giản thể và phồn thể.
- Chuyển sang tên miền chính khi được đồng ý.

## Sơ đồ kiến trúc

![Sơ đồ kiến trúc website ASTRA](.github/assets/architecture.svg)

- **Trình duyệt** tải giao diện React. React gọi API `/api/v1` bằng axios (kèm `locale`), khi phát triển thì đi qua proxy của Vite tới Rails cổng 3000.
- Mọi yêu cầu API qua **rack-cors** (chỉ tên miền khai báo) và **rack-attack** (giới hạn số lần gọi) rồi mới tới controller; controller trả JSON bằng jbuilder.
- Người dùng đăng nhập nhận token Bearer (máy chủ chỉ lưu bản băm SHA-256). Quản trị viên vào `/admin` bằng Devise (cookie phiên).
- Active Record đọc ghi MySQL; ảnh bìa lưu bằng Active Storage trên ổ đĩa máy chủ (`backend/storage`), API trả về URL đầy đủ.

## Công nghệ

| Lớp | Công nghệ |
|---|---|
| Backend | Ruby 4.0, Ruby on Rails 8.1 (REST API JSON, jbuilder) |
| Cơ sở dữ liệu | MySQL 8+ (gem `mysql2`) |
| Quản trị | ActiveAdmin 4 (beta) + Devise, Tailwind CSS v4, Active Storage (ảnh bìa) |
| Bảo mật API | `rack-cors` (chỉ cho phép tên miền khai báo), `rack-attack` (giới hạn số lần gọi) |
| Đa ngôn ngữ | `vi`, `en`, `zh-Hans`, `zh-Hant` (bảng `*_translations`, không có bản dịch thì trả bản `vi`) |
| Frontend | React 19, Vite 8, React Router, Tailwind CSS v4 (Sáng/Tối), i18next, axios |
| Kiểm thử | Minitest (integration test cho API và admin), RuboCop |

## Cấu trúc thư mục

```
astra/
├── .github/assets/              # Ảnh dùng trong README (sơ đồ kiến trúc)
├── deploy/                      # Cấu hình Nginx, dịch vụ, sao lưu và hướng dẫn đưa lên máy chủ
├── backend/                     # Rails 8: API /api/v1 + trang quản trị /admin
│   ├── app/
│   │   ├── admin/               # Trang quản trị ActiveAdmin: khóa học, bài viết, phản hồi, người dùng, cài đặt
│   │   ├── assets/
│   │   │   ├── javascripts/     # rich_editor.js – gắn CKEditor 5 vào ô nội dung bài viết
│   │   │   └── stylesheets/     # active_admin.css – giao diện admin (Tailwind, sáng/tối)
│   │   ├── controllers/
│   │   │   ├── admin/           # Tải ảnh cho trình soạn thảo (chỉ quản trị viên)
│   │   │   └── api/v1/          # Endpoint công khai: courses, posts, search, settings, leads, chat, auth
│   │   ├── helpers/             # rich_text_helper (lọc HTML bài viết), admin_helper
│   │   ├── services/            # chat_assistant.rb – gọi Claude; chat_faq.rb – trả lời theo dữ liệu khi không dùng được AI
│   │   ├── models/              # Course, Post, *Translation, CourseSchedule, Lead, Setting, User, UserSession
│   │   └── views/
│   │       ├── active_admin/    # Trang đăng nhập admin, thẻ <head> admin
│   │       └── api/v1/          # Jbuilder: chọn cột JSON trả về
│   ├── config/
│   │   ├── initializers/        # cors.rb, rack_attack.rb (giới hạn số lần gọi), active_admin.rb, devise.rb
│   │   └── routes.rb            # /api/v1/... và /admin
│   ├── db/
│   │   ├── migrate/             # Lịch sử thay đổi cấu trúc bảng
│   │   ├── seeds/               # Dữ liệu mẫu chia theo bước (00_admin_user → 09_setting_translations) + ảnh bìa
│   │   └── schema.rb
│   └── test/
│       ├── models/              # Kiểm thử model
│       └── integration/         # Kiểm thử API (api/v1) và trang quản trị (admin)
└── frontend/                    # React 19 + Vite
    ├── public/                  # favicon.svg
    └── src/
        ├── App.jsx              # Khai báo đường dẫn (React Router)
        ├── main.jsx             # Điểm khởi động
        ├── index.css            # Tailwind + style riêng từng khu vực
        ├── configs/Apis.js      # axios baseURL /api/v1 + danh sách endpoints
        ├── contexts/            # AuthContext, SettingsContext, LeadModalContext
        ├── hooks/               # useCourses, usePosts, useDebounce, useReveal, useScrollProgress…
        ├── i18n/locales/        # vi.json, en.json, zh-Hans.json, zh-Hant.json
        ├── utils/               # Hàm định dạng (ngày, tiền)
        ├── assets/              # Logo, ảnh khóa học (astra/), ảnh trang Về ASTRA (about/)
        ├── pages/               # Mỗi file là một trang, chỉ ghép các khối lại
        │   ├── Home.jsx         # /
        │   ├── About.jsx        # /ve-astra
        │   ├── Courses.jsx, CourseDetail.jsx   # /khoa-hoc, /khoa-hoc/:slug
        │   ├── Posts.jsx, PostDetail.jsx       # /hoat-dong, /bai-viet/:slug
        │   ├── Careers.jsx, Contact.jsx        # /tuyen-dung, /lien-he
        │   ├── Search.jsx, Login.jsx, Register.jsx, NotFound.jsx
        └── components/          # Các khối giao diện, chia theo khu vực
            ├── layout/          # Layout, Header, Footer, Logo, nút liên hệ nổi, con trỏ ngôi sao, đổi ngôn ngữ/giao diện
            ├── home/            # Banner (+ BannerPlanets, BannerComposition, CourseConstellation, StardustPhoto, Cosmos),
            │                    # CourseMarquee, UnlockSection, WhyAstra, NewsShowcase
            ├── about/           # AboutHero, AboutStats (số liệu nổi bật), AboutStory (tầm nhìn, sứ mệnh), AboutMotto, AboutCampus, AboutTeam (thẻ tên), AboutCta, AstraScene + AstraBuilding (sáng → trưa → chiều → tối)
            ├── courses/         # CourseCard, CourseCarousel
            ├── posts/           # PostCard (+ nhãn MỚI), ApplyLink (nút Ứng tuyển)
            ├── lead/            # LeadForm – biểu mẫu tư vấn
            ├── auth/            # AuthShell – khung trang đăng nhập/đăng ký
            └── common/          # PageHero, Status (Spinner, ErrorMessage), FacebookPage (khung fanpage), HopText (chữ nảy khi rê chuột)
```

Quy ước: trang trong `pages/` chỉ lấy dữ liệu và ghép các khối; mỗi khối (`<section>`) nằm trong một file riêng ở `components/<khu vực>/`.

## Cài đặt và chạy

Làm theo thứ tự dưới đây là chạy được website **có sẵn dữ liệu mẫu và ảnh bìa** trên máy của bạn.

### Bước 1. Cài phần mềm cần có

| Phần mềm | Phiên bản | Ghi chú |
|---|---|---|
| Git | bất kỳ | Để tải mã nguồn |
| Ruby | 4.0.10 (xem `backend/.ruby-version`) | Windows: cài **RubyInstaller bản có Devkit** |
| Bundler | đi kèm Ruby | Kiểm tra: `bundle -v` |
| MySQL | 8 trở lên | Phải **đang chạy** (Windows: dịch vụ `MySQL80` trong Services) |
| Node.js | 20 trở lên, kèm npm | Kiểm tra: `node -v` |

### Bước 2. Tải mã nguồn

```bash
git clone https://github.com/Teaching2504/Astra.git
cd Astra
```

### Bước 3. Tạo file `backend/.env`

File này chứa mật khẩu nên **không** có trên Git, mỗi máy tự tạo từ file mẫu:

```bash
cd backend
cp .env.example .env          # Windows (cmd/PowerShell): copy .env.example .env
```

Mở `backend/.env` và điền:

| Biến | Ý nghĩa | Ví dụ |
|---|---|---|
| `DB_USERNAME`, `DB_PASSWORD`, `DB_HOST` | Tài khoản MySQL trên máy bạn | `root`, mật khẩu MySQL của bạn, `127.0.0.1` |
| `MYSQL_DLL_DIR` | (Chỉ Windows) thư mục chứa `libmysql.dll` | `C:/Program Files/MySQL/MySQL Server 8.0/lib` |
| `CORS_ORIGINS` | Tên miền frontend được gọi API, cách nhau dấu phẩy | `http://localhost:5173` |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Tài khoản quản trị được tạo khi chạy `db:seed` (mật khẩu 12–128 ký tự) | `admin@example.com` |
| `FRONTEND_URL` | Địa chỉ nút "Về trang chủ website" ở trang đăng nhập admin | `http://localhost:5173` |
| `ANTHROPIC_API_KEY` | Khóa API Claude cho chatbot (tạo ở Claude Console). Để trống thì chatbot tự trả lời theo dữ liệu (không dùng AI) | `sk-ant-...` |
| `GEMINI_API_KEY` | Khóa Google Gemini, tạo miễn phí ở https://aistudio.google.com/apikey (đổi model bằng `GEMINI_MODEL` nếu cần). Có khóa thì khi soạn khóa học, bài viết ở `/admin` có thể chọn "nhờ AI dịch" sang tiếng Anh, giản thể, phồn thể; hết lượt miễn phí thì trang báo và chuyển sang tự nhập. Để trống thì chỉ tự nhập được | (để trống) |

Ví dụ một file `backend/.env` hoàn chỉnh (giá trị chỉ để minh họa, hãy thay bằng thông tin của máy bạn và **không** đưa file này lên Git):

```dotenv
DB_USERNAME=root
DB_PASSWORD=mat_khau_mysql_cua_ban
DB_HOST=127.0.0.1
MYSQL_DLL_DIR=C:/Program Files/MySQL/MySQL Server 8.0/lib

CORS_ORIGINS=http://localhost:5173
FRONTEND_URL=http://localhost:5173

ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=DoiMatKhauNay@2026

ANTHROPIC_API_KEY=
```

`MYSQL_DLL_DIR` chỉ cần trên Windows: đó là thư mục chứa `libmysql.dll`. Trên macOS và Linux thì bỏ dòng này. `ADMIN_PASSWORD` phải dài 12–128 ký tự.

### Bước 4. Chạy backend (cửa sổ terminal thứ nhất)

```bash
cd backend
bundle install                # Cài gem Ruby
npm install                   # Cài Tailwind và CKEditor cho trang admin
npm run build:css             # Tạo CSS admin + chép CKEditor 5 vào app/assets/builds
bin/rails db:create db:migrate db:seed
bin/rails server              # http://localhost:3000
```

`db:seed` nhập dữ liệu mẫu từ `backend/db/seeds/`: 8 khóa học (tiếng Anh, tiếng Trung, tin học) kèm nội dung tiếng Việt, tiếng Anh, tiếng Trung giản thể và phồn thể, lịch khai giảng và học phí, 6 bài viết (hoạt động, tuyển dụng), thông tin chung của trung tâm, ảnh bìa (`backend/db/seeds/images/`) và tài khoản quản trị. Chạy lại `db:seed` nhiều lần không tạo bản trùng.

Trên Windows, lệnh `bin/rails` có thể phải gõ là `ruby bin/rails`.

### Bước 5. Chạy frontend (cửa sổ terminal thứ hai)

```bash
cd frontend
npm install
npm run dev                   # http://localhost:5173 (gọi API qua /api/v1 → localhost:3000)
```

### Bước 6. Mở website

| Địa chỉ | Nội dung |
|---|---|
| <http://localhost:5173> | Website ASTRA |
| <http://localhost:3000/admin> | Trang quản trị, đăng nhập bằng `ADMIN_EMAIL` / `ADMIN_PASSWORD` trong `.env` |
| <http://localhost:3000/api/v1/courses> | Thử API, phải thấy danh sách khóa học dạng JSON |

Những lần sau chỉ cần bật MySQL, rồi chạy `bin/rails server` trong `backend` và `npm run dev` trong `frontend`.

### Dữ liệu nào có khi clone về

| Có sẵn trong Git | Không có trong Git |
|---|---|
| Mã nguồn, migration, dữ liệu mẫu (seed), ảnh bìa mẫu | `backend/.env`, `backend/config/master.key` (bí mật, mỗi máy tự tạo) |
| | Nội dung thêm hoặc sửa qua `/admin` (nằm trong MySQL của máy đã nhập) |
| | Ảnh tải lên qua `/admin` (`backend/storage/`) |

### Lỗi thường gặp

| Lỗi | Cách sửa |
|---|---|
| `Access denied for user 'root'` | Sai `DB_USERNAME` / `DB_PASSWORD` trong `backend/.env` |
| `Can't connect to MySQL server` | MySQL chưa chạy, hoặc `DB_HOST` sai |
| Windows: lỗi nạp `mysql2` / thiếu `libmysql.dll` | Đặt `MYSQL_DLL_DIR` trỏ đúng thư mục chứa `libmysql.dll` |
| `Admin user: skipped` khi chạy seed | Chưa điền `ADMIN_EMAIL` / `ADMIN_PASSWORD`, điền xong chạy lại `bin/rails db:seed` |
| Trang admin không có màu, thiếu trình soạn thảo | Chưa chạy `npm install` và `npm run build:css` trong `backend` |
| Website hiện nhưng không có khóa học | Backend chưa chạy ở cổng 3000, hoặc chưa chạy `db:seed` |
| Cổng 3000 hoặc 5173 đang bận | Tắt cửa sổ server cũ đang chạy rồi chạy lại |

Trang hiện có:

| Đường dẫn | Trang |
|---|---|
| `/` | Trang chủ: chữ ASTRA lớn, dải chữ chạy tên khóa học, khóa học nổi bật, nhóm khóa học |
| `/ve-astra` | Về ASTRA: bố cục theo trang gốc (giới thiệu, số liệu nổi bật đếm dần, tầm nhìn, sứ mệnh, môi trường học tập), đội ngũ dạng thẻ tên; các khối hiện dần khi cuộn; tòa nhà ASTRA vẽ bằng SVG, cuộn qua sáng (mặt trời mọc, mây) → trưa → hoàng hôn → tối (trăng, sao, sao băng, đèn sáng) rồi hiện địa chỉ; cuối trang là lời mời liên hệ và khung fanpage Facebook |
| `/khoa-hoc` | Danh sách khóa học: lọc nhóm (`?category=`), tìm kiếm (chờ 500 ms sau khi ngừng gõ), nút "Tải thêm" |
| `/khoa-hoc/:slug` | Chi tiết khóa học, lịch khai giảng, học phí, hotline / Zalo |
| `/hoat-dong` | Hoạt động và sự kiện; bài đăng trong 7 ngày gần nhất có nhãn **MỚI** |
| `/tuyen-dung` | Tuyển dụng: bố cục theo trang gốc, mỗi vị trí là một khung đóng/mở (ngày đăng, mô tả, yêu cầu, phúc lợi) kèm nút Ứng tuyển |
| `/lien-he` | Liên hệ: địa chỉ, hotline, email, biểu mẫu tư vấn, bản đồ |
| `/bai-viet/:slug` | Chi tiết bài viết |

Header và footer lấy hotline, địa chỉ, email, mạng xã hội từ `GET /api/v1/settings`. Ngôn ngữ chọn ở header được lưu lại và gửi kèm `locale` khi gọi API.

### Kiểm thử

```bash
cd backend
bin/rails db:test:prepare
bin/rails test
bin/rubocop
```

## Trang quản trị

- Địa chỉ: <http://localhost:3000/admin>, đăng nhập bằng email và mật khẩu trong `.env`.
- Chỉ có **một** tài khoản quản trị, **không có đăng ký**; khóa tài khoản 1 giờ sau 10 lần sai mật khẩu, tự đăng xuất sau 2 giờ không thao tác.
- Chức năng: bảng điều khiển (số liệu, phản hồi mới, lịch khai giảng sắp tới); quản lý phản hồi tư vấn (lọc, đổi trạng thái hàng loạt); khóa học (nội dung theo ngôn ngữ, lịch khai giảng, học phí, ảnh bìa, ẩn khóa học); bài viết (hoạt động, sự kiện, tuyển dụng, hẹn giờ đăng; soạn nội dung bằng CKEditor 5: tiêu đề, in đậm, màu chữ, danh sách, link, bảng, trích dẫn, chèn ảnh tải lên); thông tin chung của trung tâm; đổi mật khẩu.

## API `/api/v1`

| Phương thức | Đường dẫn | Chức năng | Tham số |
|---|---|---|---|
| GET | `/courses` | Danh sách khóa học đang hiện (8 mục/trang) | `page`, `q`, `category` (`english`, `chinese`, `computer`), `locale` |
| GET | `/courses/:slug` | Chi tiết khóa học | `locale` |
| GET | `/courses/:slug/schedules` | Lịch khai giảng và học phí | `locale` |
| GET | `/posts` | Danh sách bài viết (8 mục/trang) | `page`, `post_type` (`activity`, `event`, `recruitment`), `q`, `locale` |
| GET | `/posts/:slug` | Chi tiết bài viết (có thêm `body`, `apply_url` là link ứng tuyển của bài tuyển dụng) | `locale` |
| GET | `/search` | Tìm khóa học và bài viết | `q`, `locale` |
| GET | `/settings` | Thông tin chung (hotline, địa chỉ, email, mạng xã hội) dạng `{ key: value }` | `locale` |
| POST | `/leads` | Gửi biểu mẫu tư vấn, trả `201 Created` | JSON: `full_name`, `phone`, `email`, `course_id`, `message`, `locale`, `source` (`chatbot` khi mở từ khung chat, giá trị khác lưu là `form`) |
| POST | `/chat` | Hỏi đáp với chatbot, trả `{ "reply": "...", "mode": "ai" \| "faq" }`. Có khóa API thì Claude Opus 5.5 trả lời (`ai`); chưa có khóa hoặc dịch vụ AI lỗi thì trả lời theo dữ liệu khóa học, lịch khai giảng và cài đặt (`faq`) | JSON: `message` (tối đa 500 ký tự), `locale`, `history` (không bắt buộc, tối đa 10 lượt `{ role: "user" \| "assistant", content }`, bắt đầu bằng `user`, kết thúc bằng `assistant`) |
| POST | `/auth/register` | Đăng ký tài khoản người dùng, trả `201 Created` kèm `token` (mỗi email chỉ một tài khoản) | JSON: `full_name`, `email`, `phone` (không bắt buộc), `password` (8–72 ký tự), `locale` |
| POST | `/auth/login` | Đăng nhập bằng email hoặc số điện thoại, trả `token` (hạn 30 ngày) | JSON: `login`, `password`, `locale` |
| GET | `/auth/me` | Thông tin người dùng đang đăng nhập | Header `Authorization: Bearer <token>` |
| DELETE | `/auth/logout` | Đăng xuất (hủy token), trả `204` | Header `Authorization: Bearer <token>` |

Quy ước:

- Danh sách: `{ "count": 25, "page": 1, "per_page": 8, "results": [ ... ] }`.
- Lỗi: mã HTTP đúng (400, 401, 403, 404, 429) kèm `{ "error": "..." }` theo ngôn ngữ `locale`.
- Tài khoản người dùng: Gmail bỏ qua dấu chấm và phần `+...` khi so trùng (`a.b+x@gmail.com` = `ab@gmail.com`); token chỉ lưu dạng băm SHA-256; khóa tài khoản sẽ hủy mọi phiên đăng nhập.
- Ảnh bìa trả về URL đầy đủ.
- Giới hạn: mọi API 300 lần / 5 phút / IP; `POST /leads` 5 lần / 10 phút / IP; `POST /chat` 10 lần / phút và 60 lần / giờ / IP; đăng nhập admin 5 lần / phút / IP; đăng ký 5 lần / giờ / IP; đăng nhập người dùng 10 lần / phút / IP và 10 lần / 15 phút / tài khoản.

Ví dụ:

```bash
curl "http://localhost:3000/api/v1/courses?category=english&locale=en"
curl -X POST http://localhost:3000/api/v1/leads \
  -H "Content-Type: application/json" \
  -d '{"full_name":"Nguyễn Văn An","phone":"0909123456","locale":"vi"}'
```
