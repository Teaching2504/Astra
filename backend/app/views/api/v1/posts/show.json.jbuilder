json.partial! "api/v1/posts/post", post: @post
json.apply_url @post.apply_url.presence
json.body rich_text_html(@post.translation_for(@locale).body, request.base_url)
json.available_locales @post.translations.map(&:locale).sort
