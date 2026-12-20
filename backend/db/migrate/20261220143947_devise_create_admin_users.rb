class DeviseCreateAdminUsers < ActiveRecord::Migration[8.1]
  def change
    create_table :admin_users do |t|
      t.string :email, null: false, default: ""
      t.string :encrypted_password, null: false, default: ""
      t.datetime :remember_created_at
      t.integer :failed_attempts, null: false, default: 0
      t.datetime :locked_at

      t.timestamps null: false
    end

    add_index :admin_users, :email, unique: true
  end
end
