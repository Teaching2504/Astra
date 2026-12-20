translation = course.translation_for(@locale)

json.extract! course, :id, :slug, :category, :age_group, :position
json.cover_image course.cover_image_url(request.base_url)
json.locale translation.locale
json.title translation.title
json.summary translation.summary
