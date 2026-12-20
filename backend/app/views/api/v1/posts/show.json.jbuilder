json.partial! "api/v1/posts/post", post: @post
json.body @post.translation_for(@locale).body
json.available_locales @post.translations.map(&:locale).sort
