class Course < ApplicationRecord
  SEARCH_COLUMNS = %w[title summary].freeze

  include Sluggable
  include Translatable
  include CoverImage

  has_one_attached :banner_photo
  has_one_attached :intro_photo
  has_many_attached :gallery_photos

  attribute :remove_banner_photo, :boolean, default: false
  attribute :remove_intro_photo, :boolean, default: false
  attribute :remove_gallery_photos, :boolean, default: false

  has_many :schedules, class_name: "CourseSchedule", inverse_of: :course, dependent: :restrict_with_error
  has_many :leads, dependent: :nullify
  accepts_nested_attributes_for :schedules, allow_destroy: true

  enum :category, { english: "english", chinese: "chinese", computer: "computer" }, validate: true
  enum :status, { draft: "draft", published: "published", hidden: "hidden" }, default: :draft, validate: true

  validates :age_group, length: { maximum: 50 }
  validates :position, numericality: { only_integer: true, greater_than_or_equal_to: 0 }

  scope :ordered, -> { order(:position, :id) }
  scope :visible, -> { published.ordered }
  scope :with_page_photos, -> { with_attached_banner_photo.with_attached_intro_photo.with_attached_gallery_photos }

  validate :page_photos_must_be_images
  after_save :purge_removed_page_photos

  def photo_url(attachment, base_url)
    return unless attachment.attached?

    Rails.application.routes.url_helpers.rails_blob_url(attachment, host: base_url)
  end

  def gallery_urls(base_url)
    gallery_photos.map { |photo| Rails.application.routes.url_helpers.rails_blob_url(photo, host: base_url) }
  end

  def self.ransackable_attributes(_auth_object = nil)
    %w[slug category age_group status position created_at updated_at]
  end

  def self.ransackable_associations(_auth_object = nil)
    %w[translations]
  end

  private

  def page_photos_must_be_images
    blobs = {
      banner_photo: banner_photo.attached? ? [ banner_photo.blob ] : [],
      intro_photo: intro_photo.attached? ? [ intro_photo.blob ] : [],
      gallery_photos: gallery_photos.attached? ? gallery_photos.blobs.to_a : []
    }
    blobs.each do |name, list|
      list.each do |blob|
        errors.add(name, :invalid_image_type) unless CONTENT_TYPES.include?(blob.content_type)
        errors.add(name, :image_too_large) if blob.byte_size > MAX_SIZE
      end
    end
  end

  def purge_removed_page_photos
    banner_photo.purge_later if remove_banner_photo && banner_photo.attached?
    intro_photo.purge_later if remove_intro_photo && intro_photo.attached?
    gallery_photos.purge_later if remove_gallery_photos && gallery_photos.attached?
    self.remove_banner_photo = self.remove_intro_photo = self.remove_gallery_photos = false
  end
end
