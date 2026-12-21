class Lead < ApplicationRecord
  PHONE_FORMAT = /\A(?:\+84|84|0)\d{9,10}\z/

  belongs_to :course, optional: true

  enum :source, { form: "form", chatbot: "chatbot" }, default: :form, validate: true
  enum :status, { pending: "pending", contacted: "contacted", enrolled: "enrolled" }, default: :pending, validate: true

  before_validation :normalize_fields

  validates :full_name, presence: true, length: { in: 2..100 }
  validates :phone, presence: true, format: { with: PHONE_FORMAT }
  validates :email, length: { maximum: 255 }, format: { with: URI::MailTo::EMAIL_REGEXP }, allow_blank: true
  validates :message, length: { maximum: 1000 }
  validates :locale, inclusion: { in: LOCALES }
  validate :course_must_be_visible, on: :create

  scope :newest, -> { order(created_at: :desc, id: :desc) }

  def self.ransackable_attributes(_auth_object = nil)
    %w[full_name phone email message status source locale course_id created_at]
  end

  def self.ransackable_associations(_auth_object = nil)
    %w[course]
  end

  def display_name
    full_name
  end

  private

  def normalize_fields
    self.full_name = full_name.to_s.squish.presence
    self.phone = phone.to_s.gsub(/[\s.\-()]/, "").presence
    self.email = email.to_s.strip.downcase.presence
    self.message = message.to_s.strip.presence
  end

  def course_must_be_visible
    return if course_id.blank?

    errors.add(:course, :invalid) unless Course.visible.exists?(id: course_id)
  end
end
