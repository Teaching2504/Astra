translation = post.translation_for(@locale)

json.extract! post, :id, :slug, :post_type, :published_at
json.cover_image post.cover_image_url(request.base_url)
json.locale translation.locale
json.title translation.title
json.excerpt translation.excerpt
