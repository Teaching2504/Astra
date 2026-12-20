class CreateLeads < ActiveRecord::Migration[8.1]
  def change
    create_table :leads do |t|
      t.string :full_name, null: false, limit: 100
      t.string :phone, null: false, limit: 20
      t.string :email
      t.references :course, foreign_key: { on_delete: :nullify }
      t.text :message
      t.string :locale, null: false, limit: 10, default: "vi"
      t.string :source, null: false, default: "form"
      t.string :status, null: false, default: "pending"

      t.timestamps
    end

    add_index :leads, [ :status, :created_at ]
    add_index :leads, :phone
  end
end
