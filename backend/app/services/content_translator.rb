class ContentTranslator
  PLAIN_FIELDS = %w[title summary intro_title description excerpt].freeze
  HTML_FIELDS = %w[body].freeze
  TARGET_LOCALES = (ApplicationRecord::LOCALES - [ ApplicationRecord::DEFAULT_LOCALE ]).freeze

  class << self
    attr_writer :client

    def client
      @client ||= AzureTranslator.new
    end
  end

  def self.missing_locales(record)
    new(record).missing_locales
  end

  def initialize(record, overwrite: false)
    @record = record
    @overwrite = overwrite
    @source = record.translations.find { |translation| translation.locale == ApplicationRecord::DEFAULT_LOCALE }
  end

  def missing_locales
    TARGET_LOCALES.select { |locale| pending_fields(locale, PLAIN_FIELDS + HTML_FIELDS).any? }
  end

  def call
    missing_locales.each { |locale| translate_into(locale) }
  end

  private

  def translate_into(locale)
    values = translated_values(locale, PLAIN_FIELDS, html: false).merge(translated_values(locale, HTML_FIELDS, html: true))
    translation = existing(locale) || @record.translations.build(locale: locale)
    translation.update!(values)
  end

  def translated_values(locale, fields, html:)
    names = pending_fields(locale, fields)
    names.zip(self.class.client.translate(names.map { |name| @source[name] }, to: locale, html: html)).to_h
  end

  def pending_fields(locale, fields)
    return [] if @source.nil?

    target = existing(locale)
    fields.select { |name| @source.has_attribute?(name) && @source[name].present? && (@overwrite || target.nil? || target[name].blank?) }
  end

  def existing(locale)
    @record.translations.find { |translation| translation.locale == locale }
  end
end
