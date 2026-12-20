class CourseTranslation < ApplicationRecord
  belongs_to :course, inverse_of: :translations

  validates :locale, inclusion: { in: LOCALES }, uniqueness: { scope: :course_id }
  validates :title, presence: true, length: { maximum: 255 }
  validates :summary, length: { maximum: 1000 }
end
