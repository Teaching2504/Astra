class CourseSchedule < ApplicationRecord
  WEEKDAYS = (1..7).to_a.freeze
  TIME_FORMAT = /\A([01]\d|2[0-3]):[0-5]\d\z/

  belongs_to :course, inverse_of: :schedules

  enum :status, { open: "open", closed: "closed" }, default: :open, validate: true

  before_validation { self.schedule_text = localized_text(DEFAULT_LOCALE) if weekdays.any? }

  validates :start_date, presence: true
  validates :schedule_text, presence: true, length: { maximum: 255 }
  validates :tuition_fee, numericality: { only_integer: true, greater_than_or_equal_to: 0 }, allow_nil: true
  validates :start_time, :end_time, format: { with: TIME_FORMAT }, allow_nil: true
  validate :times_must_be_complete

  normalizes :start_time, :end_time, with: ->(value) { value.to_s.strip.first(5).presence }

  scope :upcoming, -> { open.where(start_date: Date.current..).order(:start_date, :id) }

  def weekdays
    super.to_s.split(",").map(&:to_i)
  end

  def weekdays=(values)
    super((Array(values).map(&:to_i) & WEEKDAYS).sort.join(",").presence)
  end

  def display_name
    "#{I18n.l(start_date)} – #{schedule_text}"
  end

  def localized_text(locale)
    return schedule_text if weekdays.empty?

    names = I18n.t("api.schedule.weekdays", locale: locale)
    days = weekdays.map { |day| names[day - 1] }.join(I18n.t("api.schedule.separator", locale: locale))
    return days if start_time.blank? || end_time.blank?

    I18n.t("api.schedule.with_time", locale: locale, days: days, from: start_time, to: end_time)
  end

  private

  def times_must_be_complete
    return if start_time.blank? && end_time.blank?

    errors.add(:weekdays, :missing_weekdays) if weekdays.empty?
    if start_time.blank? || end_time.blank?
      errors.add(start_time.blank? ? :start_time : :end_time, :blank)
    elsif end_time <= start_time
      errors.add(:end_time, :end_before_start)
    end
  end
end
