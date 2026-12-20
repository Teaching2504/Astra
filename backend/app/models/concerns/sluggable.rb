module Sluggable
  extend ActiveSupport::Concern

  SLUG_FORMAT = /\A[a-z0-9]+(?:-[a-z0-9]+)*\z/

  included do
    before_validation :normalize_slug

    validates :slug, presence: true, length: { maximum: 100 }, format: { with: SLUG_FORMAT }, uniqueness: { case_sensitive: false }
  end

  private

  def normalize_slug
    self.slug = slug.to_s.strip.downcase.presence
  end
end
