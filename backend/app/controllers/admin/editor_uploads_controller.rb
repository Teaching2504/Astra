module Admin
  class EditorUploadsController < ApplicationController
    ALLOWED_TYPES = %w[image/jpeg image/png image/webp image/gif].freeze
    MAX_SIZE = 5.megabytes

    before_action :authenticate_admin_user!

    def create
      file = params[:upload]
      return render_error("Không nhận được ảnh.") unless file.respond_to?(:content_type)
      return render_error("Chỉ nhận ảnh JPG, PNG, WEBP hoặc GIF.") unless ALLOWED_TYPES.include?(file.content_type)
      return render_error("Ảnh tối đa 5 MB.") if file.size > MAX_SIZE

      blob = ActiveStorage::Blob.create_and_upload!(io: file, filename: file.original_filename, content_type: file.content_type)
      render json: { url: rails_blob_path(blob, only_path: true) }, status: :created
    end

    private

    def render_error(message)
      render json: { error: { message: message } }, status: :unprocessable_content
    end
  end
end
