class Course < ApplicationRecord
  SEARCH_COLUMNS = %w[title summary].freeze

  include Sluggable
  include Translatable
  include CoverImage

  has_many :schedules, class_name: "CourseSchedule", inverse_of: :course, dependent: :restrict_with_error
  has_many :leads, dependent: :nullify
  accepts_nested_attributes_for :schedules, allow_destroy: true

  enum :category, { english: "english", chinese: "chinese", computer: "computer" }, validate: true
  enum :status, { draft: "draft", published: "published", hidden: "hidden" }, default: :draft, validate: true

  validates :age_group, length: { maximum: 50 }
  validates :position, numericality: { only_integer: true, greater_than_or_equal_to: 0 }

  scope :ordered, -> { order(:position, :id) }
  scope :visible, -> { published.ordered }

  def self.ransackable_attributes(_auth_object = nil)
    %w[slug category age_group status position created_at updated_at]
  end

  def self.ransackable_associations(_auth_object = nil)
    %w[translations]
  end
end
