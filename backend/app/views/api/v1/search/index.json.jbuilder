json.query @query

json.courses do
  json.count @courses_count
  json.results @courses, partial: "api/v1/courses/course", as: :course
end

json.posts do
  json.count @posts_count
  json.results @posts, partial: "api/v1/posts/post", as: :post
end
