json.merge! @pagination
json.results @posts, partial: "api/v1/posts/post", as: :post
