module CoverImage
  extend ActiveSupport::Concern

  def cover_image_url(base_url)
    return if cover_image.blank?
    return cover_image if cover_image.match?(%r{\Ahttps?://}i)

    URI.join(base_url, cover_image).to_s
  end
end
