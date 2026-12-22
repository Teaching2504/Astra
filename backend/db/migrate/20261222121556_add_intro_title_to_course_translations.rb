class AddIntroTitleToCourseTranslations < ActiveRecord::Migration[8.1]
  def change
    add_column :course_translations, :intro_title, :string
  end
end
