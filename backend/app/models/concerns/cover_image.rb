module CoverImage
  extend ActiveSupport::Concern

  CONTENT_TYPES = %w[image/jpeg image/png image/webp].freeze
  MAX_SIZE = 5.megabytes

  included do
    has_one_attached :cover_photo

    attribute :remove_cover_photo, :boolean, default: false

    validate :cover_photo_must_be_image
    after_save :purge_cover_photo, if: :remove_cover_photo

    scope :with_cover, -> { with_attached_cover_photo }
  end

  def cover_image_url(base_url)
    return Rails.application.routes.url_helpers.rails_blob_url(cover_photo, host: base_url) if cover_photo.attached?
    return if cover_image.blank?
    return cover_image if cover_image.match?(%r{\Ahttps?://}i)

    URI.join(base_url, cover_image).to_s
  end

  private

  def cover_photo_must_be_image
    return unless cover_photo.attached?

    errors.add(:cover_photo, :invalid_image_type) unless CONTENT_TYPES.include?(cover_photo.blob.content_type)
    errors.add(:cover_photo, :image_too_large) if cover_photo.blob.byte_size > MAX_SIZE
  end

  def purge_cover_photo
    cover_photo.purge_later
    self.remove_cover_photo = false
  end
end
