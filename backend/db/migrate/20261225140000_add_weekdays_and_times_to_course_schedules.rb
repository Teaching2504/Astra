class AddWeekdaysAndTimesToCourseSchedules < ActiveRecord::Migration[8.1]
  def change
    add_column :course_schedules, :weekdays, :string, limit: 20
    add_column :course_schedules, :start_time, :string, limit: 5
    add_column :course_schedules, :end_time, :string, limit: 5
  end
end
