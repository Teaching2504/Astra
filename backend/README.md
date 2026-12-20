# ASTRA – Backend (Rails)

API `/api/v1` và trang quản trị `/admin` của website Trung tâm Ngoại ngữ ASTRA.

Hướng dẫn cài đặt, biến môi trường, danh sách API và cách chạy test: xem [README ở thư mục gốc](../README.md).

```bash
bundle install
npm install && npm run build:css
bin/rails db:create db:migrate db:seed
bin/rails server
```
