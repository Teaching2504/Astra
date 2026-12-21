class User < ApplicationRecord
  PHONE_FORMAT = Lead::PHONE_FORMAT
  GMAIL_DOMAINS = %w[gmail.com googlemail.com].freeze
  PASSWORD_LENGTH = 8..72

  has_secure_password
  has_many :sessions, class_name: "UserSession", dependent: :delete_all

  enum :status, { active: "active", locked: "locked" }, default: :active, validate: true

  before_validation :normalize_fields

  validates :full_name, presence: true, length: { in: 2..100 }
  validates :email, presence: true, length: { maximum: 255 }, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :phone, format: { with: PHONE_FORMAT }, uniqueness: true, allow_nil: true
  validates :password, length: { in: PASSWORD_LENGTH }, allow_nil: true
  validates :locale, inclusion: { in: LOCALES }
  validate :email_must_be_unique

  after_update :revoke_sessions, if: -> { saved_change_to_status? && locked? }

  scope :newest, -> { order(created_at: :desc, id: :desc) }

  def self.canonical_email(value)
    local, domain = value.to_s.strip.downcase.split("@", 2)
    return value.to_s.strip.downcase if local.blank? || domain.blank?
    return "#{local}@#{domain}" unless GMAIL_DOMAINS.include?(domain)

    "#{local.split('+', 2).first.delete('.')}@gmail.com"
  end

  def self.normalize_phone(value)
    value.to_s.gsub(/[\s.\-()]/, "").sub(/\A(?:\+84|84)(?=\d{9,10}\z)/, "0").presence
  end

  def self.find_by_login(login)
    value = login.to_s.strip
    return if value.blank?

    if value.include?("@")
      find_by(email_canonical: canonical_email(value))
    else
      find_by(phone: normalize_phone(value))
    end
  end

  def self.ransackable_attributes(_auth_object = nil)
    %w[full_name email phone status locale created_at last_sign_in_at]
  end

  def display_name
    full_name
  end

  private

  def normalize_fields
    self.full_name = full_name.to_s.squish.presence
    self.email = email.to_s.strip.downcase.presence
    self.email_canonical = email.present? ? self.class.canonical_email(email) : nil
    self.phone = self.class.normalize_phone(phone)
  end

  def email_must_be_unique
    return if email_canonical.blank?

    taken = self.class.where(email_canonical: email_canonical).where.not(id: id).exists?
    errors.add(:email, :taken) if taken
  end

  def revoke_sessions
    sessions.delete_all
  end
end
