class CreateUsers < ActiveRecord::Migration[8.1]
  def change
    create_table :users do |t|
      t.string :full_name, null: false, limit: 100
      t.string :email, null: false
      t.string :email_canonical, null: false
      t.string :phone, limit: 20
      t.string :password_digest, null: false
      t.string :locale, null: false, limit: 10, default: "vi"
      t.string :status, null: false, default: "active"
      t.datetime :last_sign_in_at

      t.timestamps
    end

    add_index :users, :email_canonical, unique: true
    add_index :users, :phone, unique: true
    add_index :users, [ :status, :created_at ]
  end
end
