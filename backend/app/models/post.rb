class Post < ApplicationRecord
  SEARCH_COLUMNS = %w[title excerpt body].freeze

  include Sluggable
  include Translatable
  include CoverImage

  enum :post_type, { activity: "activity", event: "event", recruitment: "recruitment" }, validate: true
  enum :status, { draft: "draft", published: "published", hidden: "hidden" }, default: :draft, validate: true

  before_validation :set_published_at

  scope :newest, -> { order(published_at: :desc, id: :desc) }
  scope :visible, -> { published.where(published_at: ..Time.current).newest }

  private

  def set_published_at
    self.published_at ||= Time.current if published?
  end
end
