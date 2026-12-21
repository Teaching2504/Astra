class UserSession < ApplicationRecord
  LIFETIME = 30.days
  TOUCH_INTERVAL = 1.hour

  belongs_to :user

  scope :alive, -> { where("expires_at > ?", Time.current) }

  def self.digest(token)
    OpenSSL::Digest::SHA256.hexdigest(token.to_s)
  end

  def self.start(user, ip_address:, user_agent:)
    token = SecureRandom.urlsafe_base64(32)
    session = user.sessions.create!(
      token_digest: digest(token),
      expires_at: LIFETIME.from_now,
      last_used_at: Time.current,
      ip_address: ip_address.to_s.first(45),
      user_agent: user_agent.to_s.first(255)
    )
    [ session, token ]
  end

  def self.authenticate(token)
    return if token.blank?

    session = alive.includes(:user).find_by(token_digest: digest(token))
    return unless session&.user&.active?

    session.update_column(:last_used_at, Time.current) if session.last_used_at.nil? || session.last_used_at < TOUCH_INTERVAL.ago
    session
  end
end
