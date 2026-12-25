class CreateSettingTranslations < ActiveRecord::Migration[8.1]
  def change
    create_table :setting_translations do |t|
      t.references :setting, null: false, foreign_key: { on_delete: :cascade }
      t.string :locale, null: false, limit: 10
      t.text :value, null: false

      t.timestamps
    end

    add_index :setting_translations, [ :setting_id, :locale ], unique: true
  end
end
