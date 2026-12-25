class ContentTranslator
  FIELDS = %w[title summary intro_title description excerpt body].freeze
  TARGET_LOCALES = (ApplicationRecord::LOCALES - [ ApplicationRecord::DEFAULT_LOCALE ]).freeze

  class << self
    attr_writer :client

    def client
      @client ||= GeminiTranslator.new
    end
  end

  attr_reader :remaining_locales

  def self.missing_locales(record)
    new(record).missing_locales
  end

  def initialize(record, refresh: [])
    @record = record
    @refresh = refresh
    @source = record.translations.find { |translation| translation.locale == ApplicationRecord::DEFAULT_LOCALE }
    @remaining_locales = missing_locales
  end

  def missing_locales
    TARGET_LOCALES.select { |locale| pending_fields(locale).any? }
  end

  def call
    results = fetch_translations
    errors = results.filter_map { |locale, result| result.is_a?(StandardError) ? result : save(locale, result) }
    raise errors.find { |error| error.is_a?(GeminiTranslator::QuotaExceeded) } || errors.first if errors.any?
  end

  private

  def fetch_translations
    client = self.class.client
    threads = @remaining_locales.to_h do |locale|
      texts = pending_fields(locale).index_with { |name| @source[name] }
      [ locale, Thread.new { request(client, texts, locale) } ]
    end
    threads.transform_values(&:value)
  end

  def request(client, texts, locale)
    client.translate(texts, to: locale)
  rescue GeminiTranslator::Error => e
    e
  end

  def save(locale, values)
    translation = existing(locale) || @record.translations.build(locale: locale)
    translation.update!(values)
    @remaining_locales.delete(locale)
    nil
  rescue ActiveRecord::RecordInvalid => e
    e
  end

  def pending_fields(locale)
    return [] if @source.nil?

    target = existing(locale)
    FIELDS.select { |name| @source.has_attribute?(name) && @source[name].present? && (@refresh.include?(name) || target.nil? || target[name].blank?) }
  end

  def existing(locale)
    @record.translations.find { |translation| translation.locale == locale }
  end
end
