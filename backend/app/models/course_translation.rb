class CourseTranslation < ApplicationRecord
  belongs_to :course, inverse_of: :translations

  def self.ransackable_attributes(_auth_object = nil)
    %w[locale title]
  end

  validates :locale, inclusion: { in: LOCALES }, uniqueness: { scope: :course_id }
  validates :title, presence: true, length: { maximum: 255 }
  validates :summary, length: { maximum: 1000 }
  validates :intro_title, length: { maximum: 255 }
end
