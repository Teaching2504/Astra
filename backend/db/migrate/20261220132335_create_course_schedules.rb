class CreateCourseSchedules < ActiveRecord::Migration[8.1]
  def change
    create_table :course_schedules do |t|
      t.references :course, null: false, foreign_key: true
      t.date :start_date, null: false
      t.string :schedule_text, null: false
      t.bigint :tuition_fee
      t.string :status, null: false, default: "open"

      t.timestamps
    end

    add_index :course_schedules, [ :course_id, :status, :start_date ]
  end
end
