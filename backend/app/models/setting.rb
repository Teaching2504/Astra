class Setting < ApplicationRecord
  KEY_FORMAT = /\A[a-z][a-z0-9_]*\z/

  before_validation { self.key = key.to_s.strip.downcase.presence }

  validates :key, presence: true, length: { maximum: 100 }, format: { with: KEY_FORMAT }, uniqueness: { case_sensitive: false }
  validates :value, length: { maximum: 5000 }

  def self.ransackable_attributes(_auth_object = nil)
    %w[key value]
  end

  def display_name
    key
  end

  def self.to_h
    order(:key).pluck(:key, :value).to_h
  end
end
