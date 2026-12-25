class Setting < ApplicationRecord
  KEY_FORMAT = /\A[a-z][a-z0-9_]*\z/

  has_many :translations, class_name: "SettingTranslation", inverse_of: :setting, dependent: :destroy
  accepts_nested_attributes_for :translations, allow_destroy: true

  before_validation { self.key = key.to_s.strip.downcase.presence }

  validates :key, presence: true, length: { maximum: 100 }, format: { with: KEY_FORMAT }, uniqueness: { case_sensitive: false }
  validates :value, length: { maximum: 5000 }

  def self.ransackable_attributes(_auth_object = nil)
    %w[key value]
  end

  def display_name
    key
  end

  def self.to_h(locale = DEFAULT_LOCALE)
    values = order(:key).pluck(:key, :value).to_h
    return values if locale.to_s == DEFAULT_LOCALE

    values.merge(joins(:translations).where(setting_translations: { locale: locale }).pluck(:key, "setting_translations.value").to_h)
  end
end
