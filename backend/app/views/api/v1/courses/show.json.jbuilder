translation = @course.translation_for(@locale)

json.partial! "api/v1/courses/course", course: @course
json.intro_title translation.intro_title
json.description translation.description
json.banner_image @course.photo_url(@course.banner_photo, request.base_url)
json.intro_image @course.photo_url(@course.intro_photo, request.base_url)
json.gallery @course.gallery_urls(request.base_url)
json.available_locales @course.translations.map(&:locale).sort
