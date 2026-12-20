json.merge! @pagination
json.results @courses, partial: "api/v1/courses/course", as: :course
