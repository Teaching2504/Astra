class CreatePosts < ActiveRecord::Migration[8.1]
  def change
    create_table :posts do |t|
      t.string :slug, null: false
      t.string :post_type, null: false
      t.string :cover_image
      t.datetime :published_at
      t.string :status, null: false, default: "draft"

      t.timestamps
    end

    add_index :posts, :slug, unique: true
    add_index :posts, [ :status, :post_type, :published_at ]
  end
end
