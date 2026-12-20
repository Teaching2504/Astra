class CreateCourses < ActiveRecord::Migration[8.1]
  def change
    create_table :courses do |t|
      t.string :slug, null: false
      t.string :category, null: false
      t.string :age_group
      t.string :cover_image
      t.string :status, null: false, default: "draft"
      t.integer :position, null: false, default: 0

      t.timestamps
    end

    add_index :courses, :slug, unique: true
    add_index :courses, [ :status, :category, :position ]
  end
end
