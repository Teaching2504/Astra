class Course < ApplicationRecord
  SEARCH_COLUMNS = %w[title summary].freeze

  include Sluggable
  include Translatable
  include CoverImage

  has_many :schedules, class_name: "CourseSchedule", inverse_of: :course, dependent: :restrict_with_error
  has_many :leads, dependent: :nullify

  enum :category, { english: "english", chinese: "chinese" }, validate: true
  enum :status, { draft: "draft", published: "published", hidden: "hidden" }, default: :draft, validate: true

  validates :age_group, length: { maximum: 50 }
  validates :position, numericality: { only_integer: true, greater_than_or_equal_to: 0 }

  scope :ordered, -> { order(:position, :id) }
  scope :visible, -> { published.ordered }
end
