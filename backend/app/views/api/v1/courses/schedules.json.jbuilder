json.count @schedules.size
json.results @schedules do |schedule|
  json.extract! schedule, :id, :start_date, :tuition_fee, :status
  json.schedule_text schedule.localized_text(@locale)
end
