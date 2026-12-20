class CreateCourseTranslations < ActiveRecord::Migration[8.1]
  def change
    create_table :course_translations do |t|
      t.references :course, null: false, foreign_key: { on_delete: :cascade }
      t.string :locale, null: false, limit: 10
      t.string :title, null: false
      t.text :summary
      t.text :description, size: :medium

      t.timestamps
    end

    add_index :course_translations, [ :course_id, :locale ], unique: true
  end
end
