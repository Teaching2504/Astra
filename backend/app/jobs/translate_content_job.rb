class TranslateContentJob < ApplicationJob
  queue_as :default

  discard_on ActiveJob::DeserializationError
  discard_on AzureTranslator::Error do |job, error|
    Rails.logger.error("Auto translation failed for #{job.arguments.first.to_global_id}: #{error.message}")
  end
  retry_on AzureTranslator::TemporaryError, wait: :polynomially_longer, attempts: 5 do |job, error|
    Rails.logger.error("Auto translation gave up for #{job.arguments.first.to_global_id}: #{error.message}")
  end

  def perform(record, overwrite: false)
    ContentTranslator.new(record, overwrite: overwrite).call
  end
end
