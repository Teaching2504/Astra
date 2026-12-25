setting_translations = {
  "center_name" => {
    en: "ASTRA Language Center",
    "zh-Hans": "ASTRA 外语中心",
    "zh-Hant": "ASTRA 外語中心"
  },
  "company_name" => {
    en: "GIANTS Education and Training Co., Ltd.",
    "zh-Hans": "GIANTS 教育培训有限公司",
    "zh-Hant": "GIANTS 教育培訓有限公司"
  },
  "address" => {
    en: "Lot BN2-LK28, N1 Street, Vinh Thanh Quarter, Tran Bien Ward, Dong Nai Province, Vietnam",
    "zh-Hans": "越南同奈省镇边坊荣盛街区 N1 路 BN2-LK28 号（Lô BN2-LK28, đường N1, Khu phố Vinh Thạnh, Phường Trấn Biên, Đồng Nai）",
    "zh-Hant": "越南同奈省鎮邊坊榮盛街區 N1 路 BN2-LK28 號（Lô BN2-LK28, đường N1, Khu phố Vinh Thạnh, Phường Trấn Biên, Đồng Nai）"
  }
}

setting_translations.each do |key, translations|
  setting = Setting.find_by(key: key)
  next if setting.nil?

  translations.each do |locale, value|
    setting.translations.find_or_create_by!(locale: locale.to_s) { |translation| translation.value = value }
  end
end

puts "Setting translations: #{SettingTranslation.count}"
