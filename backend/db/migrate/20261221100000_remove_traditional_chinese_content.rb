class RemoveTraditionalChineseContent < ActiveRecord::Migration[8.1]
  def up
    execute "DELETE FROM course_translations WHERE locale = 'zh-Hant'"
    execute "DELETE FROM post_translations WHERE locale = 'zh-Hant'"
    execute "UPDATE leads SET locale = 'zh-Hans' WHERE locale = 'zh-Hant'"
    execute "UPDATE users SET locale = 'zh-Hans' WHERE locale = 'zh-Hant'"
  end

  def down
    raise ActiveRecord::IrreversibleMigration
  end
end
