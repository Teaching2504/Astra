cover_dir = Rails.root.join("db/seeds/images")

attach_cover = lambda do |record, file|
  next if record.nil? || record.cover_photo.attached? || !File.exist?(file)

  record.cover_photo.attach(io: File.open(file), filename: File.basename(file), content_type: "image/jpeg")
  record.save!
end

Dir[cover_dir.join("courses/*.jpg")].sort.each do |file|
  attach_cover.call(Course.find_by(slug: File.basename(file, ".jpg")), file)
end

Dir[cover_dir.join("posts/*.jpg")].sort.each do |file|
  attach_cover.call(Post.find_by(slug: File.basename(file, ".jpg")), file)
end

recruitment_cover = cover_dir.join("posts/recruitment.jpg")
Post.where(post_type: "recruitment").find_each { |post| attach_cover.call(post, recruitment_cover) }
