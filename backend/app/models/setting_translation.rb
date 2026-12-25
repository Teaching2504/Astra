class SettingTranslation < ApplicationRecord
  TRANSLATED_LOCALES = (LOCALES - [ DEFAULT_LOCALE ]).freeze

  belongs_to :setting, inverse_of: :translations

  validates :locale, inclusion: { in: TRANSLATED_LOCALES }, uniqueness: { scope: :setting_id }
  validates :value, presence: true, length: { maximum: 5000 }
end
