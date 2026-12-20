class PostTranslation < ApplicationRecord
  belongs_to :post, inverse_of: :translations

  def self.ransackable_attributes(_auth_object = nil)
    %w[locale title]
  end

  validates :locale, inclusion: { in: LOCALES }, uniqueness: { scope: :post_id }
  validates :title, presence: true, length: { maximum: 255 }
  validates :excerpt, length: { maximum: 1000 }
end
