class CreatePostTranslations < ActiveRecord::Migration[8.1]
  def change
    create_table :post_translations do |t|
      t.references :post, null: false, foreign_key: { on_delete: :cascade }
      t.string :locale, null: false, limit: 10
      t.string :title, null: false
      t.text :excerpt
      t.text :body, size: :medium

      t.timestamps
    end

    add_index :post_translations, [ :post_id, :locale ], unique: true
  end
end
