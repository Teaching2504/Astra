class ApplicationRecord < ActiveRecord::Base
  primary_abstract_class

  LOCALES = %w[vi en zh-Hans zh-Hant].freeze
  DEFAULT_LOCALE = "vi".freeze

  def self.ransackable_attributes(_auth_object = nil)
    []
  end

  def self.ransackable_associations(_auth_object = nil)
    []
  end

  def self.human_enum(attribute, value)
    human_attribute_name("#{attribute}.#{value}")
  end

  def self.enum_options(attribute)
    public_send(attribute.to_s.pluralize).keys.map { |value| [ human_enum(attribute, value), value ] }
  end
end
