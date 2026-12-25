class TranslateContentJob < ApplicationJob
  queue_as :default

  discard_on ActiveJob::DeserializationError
  discard_on GeminiTranslator::Error, ActiveRecord::RecordInvalid do |job, error|
    Rails.logger.error("Auto translation failed for #{job.arguments.first.to_global_id}: #{error.message}")
  end
  retry_on GeminiTranslator::TemporaryError, wait: :polynomially_longer, attempts: 5 do |job, error|
    Rails.logger.error("Auto translation gave up for #{job.arguments.first.to_global_id}: #{error.message}")
  end

  def perform(record, refresh: [])
    ContentTranslator.new(record, refresh: refresh).call
  end
end
