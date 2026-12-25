class Post < ApplicationRecord
  SEARCH_COLUMNS = %w[title excerpt body].freeze

  include Sluggable
  include Translatable
  include CoverImage

  enum :post_type, { activity: "activity", event: "event", recruitment: "recruitment" }, validate: true
  enum :status, { draft: "draft", published: "published", hidden: "hidden" }, default: :draft, validate: true

  validates :apply_url, length: { maximum: 255 }, format: { with: %r{\Ahttps?://\S+\z}i }, allow_blank: true

  before_validation :set_published_at

  scope :newest, -> { order(published_at: :desc, id: :desc) }
  scope :visible, -> { published.where(published_at: ..Time.current).newest }

  def self.ransackable_attributes(_auth_object = nil)
    %w[slug post_type status published_at created_at updated_at]
  end

  def self.ransackable_associations(_auth_object = nil)
    %w[translations]
  end

  private

  def set_published_at
    self.published_at ||= Time.current if published?
  end
end
