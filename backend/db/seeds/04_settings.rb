settings = {
  "center_name" => "Trung tâm Ngoại ngữ ASTRA",
  "company_name" => "Công ty TNHH Giáo dục Đào tạo GIANTS",
  "tax_code" => "3603857294",
  "address" => "Lô BN2-LK28, đường N1, Khu phố Vinh Thạnh, Phường Trấn Biên, Tỉnh Đồng Nai, Việt Nam",
  "hotline" => "0909 911 922",
  "email" => "info@astra.edu.vn",
  "hr_email" => "hr@astra.edu.vn",
  "facebook_url" => "https://www.facebook.com/astra.education.vn",
  "zalo_url" => "https://zalo.me/0909911922",
  "youtube_url" => "https://www.youtube.com/channel/UCdGe1v2Z3LHwrgc5uDlS7-g",
  "map_url" => "https://maps.app.goo.gl/E1txfxiG7YEVL6PT8"
}

settings.each do |key, value|
  Setting.find_or_initialize_by(key: key).update!(value: value)
end

puts "Settings: #{Setting.count}"
