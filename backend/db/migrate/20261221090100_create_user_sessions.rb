class CreateUserSessions < ActiveRecord::Migration[8.1]
  def change
    create_table :user_sessions do |t|
      t.references :user, null: false, foreign_key: { on_delete: :cascade }
      t.string :token_digest, null: false, limit: 64
      t.datetime :expires_at, null: false
      t.datetime :last_used_at
      t.string :ip_address, limit: 45
      t.string :user_agent

      t.timestamps
    end

    add_index :user_sessions, :token_digest, unique: true
    add_index :user_sessions, :expires_at
  end
end
