class Course < ApplicationRecord
  include Sluggable
  include Translatable
  include CoverImage

  has_many :schedules, class_name: "CourseSchedule", inverse_of: :course, dependent: :restrict_with_error

  enum :category, { english: "english", chinese: "chinese" }, validate: true
  enum :status, { draft: "draft", published: "published", hidden: "hidden" }, default: :draft, validate: true

  validates :age_group, length: { maximum: 50 }
  validates :position, numericality: { only_integer: true, greater_than_or_equal_to: 0 }

  scope :ordered, -> { order(:position, :id) }
  scope :visible, -> { published.ordered }
  scope :search, ->(query) {
    pattern = "%#{sanitize_sql_like(query)}%"
    where(id: CourseTranslation.where("title LIKE :pattern OR summary LIKE :pattern", pattern: pattern).select(:course_id))
  }
end
