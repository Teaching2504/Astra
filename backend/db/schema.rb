# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2026_12_20_142945) do
  create_table "course_schedules", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.bigint "course_id", null: false
    t.date "start_date", null: false
    t.string "schedule_text", null: false
    t.bigint "tuition_fee"
    t.string "status", default: "open", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["course_id", "status", "start_date"], name: "index_course_schedules_on_course_id_and_status_and_start_date"
    t.index ["course_id"], name: "index_course_schedules_on_course_id"
  end

  create_table "course_translations", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.bigint "course_id", null: false
    t.string "locale", limit: 10, null: false
    t.string "title", null: false
    t.text "summary"
    t.text "description", size: :medium
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["course_id", "locale"], name: "index_course_translations_on_course_id_and_locale", unique: true
    t.index ["course_id"], name: "index_course_translations_on_course_id"
  end

  create_table "courses", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.string "slug", null: false
    t.string "category", null: false
    t.string "age_group"
    t.string "cover_image"
    t.string "status", default: "draft", null: false
    t.integer "position", default: 0, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["slug"], name: "index_courses_on_slug", unique: true
    t.index ["status", "category", "position"], name: "index_courses_on_status_and_category_and_position"
  end

  create_table "leads", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.string "full_name", limit: 100, null: false
    t.string "phone", limit: 20, null: false
    t.string "email"
    t.bigint "course_id"
    t.text "message"
    t.string "locale", limit: 10, default: "vi", null: false
    t.string "source", default: "form", null: false
    t.string "status", default: "pending", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["course_id"], name: "index_leads_on_course_id"
    t.index ["phone"], name: "index_leads_on_phone"
    t.index ["status", "created_at"], name: "index_leads_on_status_and_created_at"
  end

  create_table "post_translations", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.bigint "post_id", null: false
    t.string "locale", limit: 10, null: false
    t.string "title", null: false
    t.text "excerpt"
    t.text "body", size: :medium
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["post_id", "locale"], name: "index_post_translations_on_post_id_and_locale", unique: true
    t.index ["post_id"], name: "index_post_translations_on_post_id"
  end

  create_table "posts", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.string "slug", null: false
    t.string "post_type", null: false
    t.string "cover_image"
    t.datetime "published_at"
    t.string "status", default: "draft", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["slug"], name: "index_posts_on_slug", unique: true
    t.index ["status", "post_type", "published_at"], name: "index_posts_on_status_and_post_type_and_published_at"
  end

  create_table "settings", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.string "key", limit: 100, null: false
    t.text "value"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["key"], name: "index_settings_on_key", unique: true
  end

  add_foreign_key "course_schedules", "courses"
  add_foreign_key "course_translations", "courses", on_delete: :cascade
  add_foreign_key "leads", "courses", on_delete: :nullify
  add_foreign_key "post_translations", "posts", on_delete: :cascade
end
