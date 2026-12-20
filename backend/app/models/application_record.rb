class ApplicationRecord < ActiveRecord::Base
  primary_abstract_class

  LOCALES = %w[vi en zh-Hans zh-Hant].freeze
  DEFAULT_LOCALE = "vi".freeze
end
