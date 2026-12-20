json.count @schedules.size
json.results @schedules do |schedule|
  json.extract! schedule, :id, :start_date, :schedule_text, :tuition_fee, :status
end
