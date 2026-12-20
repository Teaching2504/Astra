class CourseSchedule < ApplicationRecord
  belongs_to :course, inverse_of: :schedules

  enum :status, { open: "open", closed: "closed" }, default: :open, validate: true

  validates :start_date, presence: true
  validates :schedule_text, presence: true, length: { maximum: 255 }
  validates :tuition_fee, numericality: { only_integer: true, greater_than_or_equal_to: 0 }, allow_nil: true

  scope :upcoming, -> { open.where(start_date: Date.current..).order(:start_date, :id) }
end
