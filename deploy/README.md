# Đưa ASTRA lên Cloud Server (Ubuntu 24.04)

Mô hình: một máy chủ chạy tất cả, cùng một tên miền.

```
Trình duyệt ──https──> Nginx ──┬── /            → /var/www/astra (React đã build)
                               └── /api, /admin → Puma (Rails) :3000 → MySQL 8
```

Frontend và API chung tên miền nên không vướng CORS; frontend vẫn gọi `/api/v1` như khi chạy ở máy.

Các file trong thư mục này:

| File | Đặt ở đâu trên máy chủ | Dùng để |
|---|---|---|
| `astra.env.example` | `/home/astra/astra.env` | Biến môi trường (mật khẩu, khóa bí mật). **Không đưa lên Git** |
| `astra.service` | `/etc/systemd/system/astra.service` | Tự chạy Rails, tự bật lại khi lỗi hoặc khởi động lại máy |
| `nginx-astra.conf` | `/etc/nginx/sites-available/astra` | Phục vụ React và chuyển `/api`, `/admin` sang Rails |
| `update.sh` | chạy tại chỗ | Cập nhật code mới từ GitHub |
| `backup.sh` | chạy hằng đêm bằng cron | Sao lưu database và ảnh tải lên, giữ 7 ngày |

Trong các lệnh dưới đây, `IP_MAY_CHU` là địa chỉ IP iNET gửi qua email.

---

## Bước 1. Trỏ tên miền

Trong portal iNET → **Tên miền** → `genailab.vn` → **Quản lý DNS**, thêm bản ghi:

| Loại | Tên | Giá trị |
|---|---|---|
| A | `astra` | `IP_MAY_CHU` |

Nếu đã có bản ghi `astra` trỏ về hosting cũ (`103.75.184.20`) thì sửa giá trị thành IP mới. Đợi 5–30 phút để có hiệu lực.

## Bước 2. Đăng nhập máy chủ và tạo người dùng riêng

Trên máy Windows, mở PowerShell:

```bash
ssh -p 24700 root@IP_MAY_CHU
```

Trên máy chủ:

```bash
apt update && apt upgrade --with-new-pkgs -y
adduser --disabled-password --gecos "" astra
fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
echo '/swapfile none swap sw 0 0' >> /etc/fstab
```

iNET đặt SSH ở cổng `24700`, không phải 22: phải mở đúng cổng này trước khi bật tường lửa, nếu không sẽ bị khóa khỏi máy chủ. Vì vậy lệnh `ufw` phải chạy sau khi cài Nginx (bước 3).

Swap 2 GB giúp máy 2 GB RAM không bị treo lúc cài đặt và build.

## Bước 3. Cài phần mềm

```bash
apt install -y git curl rsync ufw build-essential libssl-dev libyaml-dev zlib1g-dev libffi-dev \
  libreadline-dev libgmp-dev libvips mysql-server libmysqlclient-dev nginx certbot python3-certbot-nginx
curl -fsSL https://deb.nodesource.com/setup_24.x | bash -
apt install -y nodejs
ufw allow 24700/tcp && ufw allow 'Nginx Full' && ufw --force enable
systemctl enable ufw
```

## Bước 4. Tạo database

```bash
mysql
```

Trong MySQL (đổi `MAT_KHAU_DB` thành mật khẩu mạnh của bạn):

```sql
CREATE USER 'astra'@'localhost' IDENTIFIED BY 'MAT_KHAU_DB';
CREATE DATABASE astra_production CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE astra_production_cache CHARACTER SET utf8mb4;
CREATE DATABASE astra_production_queue CHARACTER SET utf8mb4;
CREATE DATABASE astra_production_cable CHARACTER SET utf8mb4;
GRANT ALL PRIVILEGES ON `astra\_production%`.* TO 'astra'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

## Bước 5. Cài Ruby 4.0.10 (bằng người dùng astra)

```bash
su - astra
git clone https://github.com/rbenv/rbenv.git ~/.rbenv
git clone https://github.com/rbenv/ruby-build.git ~/.rbenv/plugins/ruby-build
echo 'export PATH="$HOME/.rbenv/bin:$PATH"' >> ~/.bashrc
echo 'eval "$(rbenv init - bash)"' >> ~/.bashrc
source ~/.bashrc
rbenv install 4.0.10
rbenv global 4.0.10
gem install bundler
```

Bước `rbenv install` mất khoảng 10–20 phút.

## Bước 6. Lấy code và tạo file môi trường

```bash
cd ~
git clone https://github.com/Teaching2504/Astra.git
cp ~/Astra/deploy/astra.env.example ~/astra.env
chmod 600 ~/astra.env
openssl rand -hex 64
```

Nếu repo để chế độ riêng tư (private), GitHub sẽ hỏi đăng nhập: dùng tên tài khoản và một **Personal access token** thay cho mật khẩu.

Lệnh cuối in ra một chuỗi dài. Mở file môi trường:

```bash
nano ~/astra.env
```

Điền:
- `SECRET_KEY_BASE` = chuỗi vừa in ra
- `DB_PASSWORD` = `MAT_KHAU_DB` ở bước 4
- `ADMIN_EMAIL`, `ADMIN_PASSWORD` = tài khoản đăng nhập `/admin`
- `ANTHROPIC_API_KEY` = khóa chatbot (để trống thì chatbot trả lời theo dữ liệu có sẵn)
- `GEMINI_API_KEY` = khóa Google Gemini (tạo ở https://aistudio.google.com/apikey) để bật lựa chọn "nhờ AI dịch" cho bài viết, khóa học (để trống thì chỉ tự nhập được)

Lưu bằng `Ctrl+O`, Enter, thoát bằng `Ctrl+X`.

## Bước 7. Cho phép astra chạy lệnh cập nhật mà không hỏi mật khẩu

Quay lại root (`exit`), rồi:

```bash
echo 'astra ALL=(root) NOPASSWD: /usr/bin/rsync -a --delete dist/ /var/www/astra/, /usr/bin/systemctl restart astra' > /etc/sudoers.d/astra
chmod 440 /etc/sudoers.d/astra
mkdir -p /var/www/astra
cp /home/astra/Astra/deploy/astra.service /etc/systemd/system/astra.service
systemctl daemon-reload
systemctl enable astra
cp /home/astra/Astra/deploy/nginx-astra.conf /etc/nginx/sites-available/astra
ln -s /etc/nginx/sites-available/astra /etc/nginx/sites-enabled/astra
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl reload nginx
```

## Bước 8. Build và chạy lần đầu

```bash
su - astra
bash ~/Astra/deploy/update.sh
cd ~/Astra/backend && set -a && . ~/astra.env && set +a && bin/rails db:seed
```

Kiểm tra Rails đang chạy:

```bash
systemctl status astra
curl -s http://127.0.0.1:3000/up
```

## Bước 9. Bật HTTPS

Quay lại root (`exit`):

```bash
certbot --nginx -d astra.genailab.vn
```

Chọn chuyển hướng HTTP sang HTTPS khi được hỏi. Chứng chỉ miễn phí, tự gia hạn.

Mở `https://astra.genailab.vn` và `https://astra.genailab.vn/admin` để kiểm tra.

## Bước 10. Sao lưu tự động mỗi đêm

```bash
su - astra
crontab -e
```

Thêm dòng (chạy lúc 2 giờ sáng):

```
0 2 * * * /bin/bash /home/astra/Astra/deploy/backup.sh >> /home/astra/backup.log 2>&1
```

Bản sao lưu nằm ở `/home/astra/backups`, tự xóa bản cũ hơn 7 ngày. Thỉnh thoảng nên tải một bản về máy.

---

## Cập nhật khi có code mới

Sau khi push code lên GitHub:

```bash
ssh -p 24700 root@IP_MAY_CHU
su - astra
bash ~/Astra/deploy/update.sh
```

## Chuyển sang astra.edu.vn

1. Người giữ tên miền `astra.edu.vn` thêm bản ghi A `@` (và `www`) trỏ về `IP_MAY_CHU`.
2. Trong `/etc/nginx/sites-available/astra`, sửa `server_name astra.genailab.vn;` thành `server_name astra.edu.vn www.astra.edu.vn;`.
3. Trong `~/astra.env`, đổi `APP_HOST`, `APP_HOSTS`, `CORS_ORIGINS`, `FRONTEND_URL` sang `astra.edu.vn` (có thể giữ cả hai tên miền, cách nhau dấu phẩy ở `APP_HOSTS`).
4. Chạy `certbot --nginx -d astra.edu.vn -d www.astra.edu.vn`, rồi `systemctl reload nginx` và `systemctl restart astra`.

## Khi có lỗi

| Hiện tượng | Xem ở đâu |
|---|---|
| Trang trắng hoặc 502 | `journalctl -u astra -n 100` |
| Lỗi Nginx | `sudo tail -n 50 /var/log/nginx/error.log` |
| Không vào được database | `systemctl status mysql` |
