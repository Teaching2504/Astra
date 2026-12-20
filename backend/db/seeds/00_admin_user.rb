email = ENV["ADMIN_EMAIL"].to_s.strip
password = ENV["ADMIN_PASSWORD"].to_s

if AdminUser.exists?
  puts "Admin user: already exists, skipped"
elsif email.present? && password.present?
  AdminUser.create!(email: email, password: password, password_confirmation: password)
  puts "Admin user: created #{email}"
else
  puts "Admin user: skipped, set ADMIN_EMAIL and ADMIN_PASSWORD in .env"
end
