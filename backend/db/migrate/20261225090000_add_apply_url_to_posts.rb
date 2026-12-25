class AddApplyUrlToPosts < ActiveRecord::Migration[8.1]
  def change
    add_column :posts, :apply_url, :string
  end
end
