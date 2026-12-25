module Translatable
  extend ActiveSupport::Concern

  TRANSLATION_MODES = %w[manual ai].freeze

  included do
    attribute :translation_mode, :string

    has_many :translations, class_name: "#{name}Translation", inverse_of: name.underscore.to_sym, dependent: :destroy
    accepts_nested_attributes_for :translations, allow_destroy: true

    validate :must_have_default_translation
  end

  class_methods do
    def search(query)
      pattern = "%#{sanitize_sql_like(query)}%"
      conditions = self::SEARCH_COLUMNS.map { |column| "#{column} LIKE :pattern" }.join(" OR ")
      translation_class = reflect_on_association(:translations).klass

      where(id: translation_class.where(conditions, pattern: pattern).select("#{model_name.singular}_id"))
    end
  end

  def display_name
    translation_for(self.class::DEFAULT_LOCALE)&.title || slug
  end

  def form_translations
    by_locale = translations.index_by(&:locale)
    self.class::LOCALES.map { |locale| by_locale[locale] || translations.build(locale: locale) }
  end

  def translation_for(locale)
    by_locale = translations.index_by(&:locale)
    by_locale[locale.to_s] || by_locale[self.class::DEFAULT_LOCALE]
  end

  private

  def must_have_default_translation
    kept = translations.reject(&:marked_for_destruction?)
    return if kept.any? { |translation| translation.locale == self.class::DEFAULT_LOCALE }

    errors.add(:translations, :missing_default_locale)
  end
end
