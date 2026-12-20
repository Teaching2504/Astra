json.partial! "api/v1/courses/course", course: @course
json.description @course.translation_for(@locale).description
json.available_locales @course.translations.map(&:locale).sort
