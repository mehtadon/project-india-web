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

ActiveRecord::Schema[8.1].define(version: 2026_12_31_130000) do
  create_table "candidate_answers", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.bigint "candidate_id", null: false
    t.bigint "manifesto_item_id", null: false
    t.string "stance", limit: 20, null: false
    t.text "note"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["candidate_id", "manifesto_item_id"], name: "index_candidate_answers_on_candidate_id_and_manifesto_item_id", unique: true
    t.index ["manifesto_item_id"], name: "index_candidate_answers_on_manifesto_item_id"
  end

  create_table "candidates", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.bigint "place_id", null: false
    t.bigint "user_id"
    t.string "name", limit: 60, null: false
    t.string "party", limit: 80
    t.text "statement"
    t.string "status", limit: 20, default: "pending", null: false
    t.datetime "hidden_at"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["place_id", "status"], name: "index_candidates_on_place_id_and_status"
    t.index ["place_id"], name: "index_candidates_on_place_id"
    t.index ["user_id"], name: "index_candidates_on_user_id"
  end

  create_table "collaborators", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.bigint "idea_id", null: false
    t.bigint "user_id", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["idea_id", "user_id"], name: "index_collaborators_on_idea_id_and_user_id", unique: true
    t.index ["user_id"], name: "index_collaborators_on_user_id"
  end

  create_table "comments", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.bigint "user_id", null: false
    t.bigint "idea_id", null: false
    t.text "body", null: false
    t.datetime "hidden_at"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["idea_id"], name: "index_comments_on_idea_id"
    t.index ["user_id"], name: "index_comments_on_user_id"
  end

  create_table "event_signups", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.bigint "event_id", null: false
    t.bigint "user_id", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["event_id", "user_id"], name: "index_event_signups_on_event_id_and_user_id", unique: true
    t.index ["user_id"], name: "index_event_signups_on_user_id"
  end

  create_table "events", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.bigint "place_id", null: false
    t.bigint "user_id", null: false
    t.bigint "manifesto_item_id"
    t.string "title", limit: 120, null: false
    t.text "description", null: false
    t.string "organiser", limit: 100, null: false
    t.string "location", limit: 200, null: false
    t.datetime "starts_at", null: false
    t.datetime "ends_at", null: false
    t.integer "capacity"
    t.integer "event_signups_count", default: 0, null: false
    t.string "status", limit: 20, default: "pending", null: false
    t.datetime "hidden_at"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["manifesto_item_id"], name: "index_events_on_manifesto_item_id"
    t.index ["place_id", "starts_at"], name: "index_events_on_place_id_and_starts_at"
    t.index ["place_id"], name: "index_events_on_place_id"
    t.index ["status", "starts_at"], name: "index_events_on_status_and_starts_at"
    t.index ["user_id"], name: "index_events_on_user_id"
  end

  create_table "help_requests", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.string "name", limit: 60, null: false
    t.string "contact", limit: 120, null: false
    t.string "location", limit: 120, null: false
    t.string "topic", limit: 30, null: false
    t.text "message"
    t.string "status", limit: 20, default: "open", null: false
    t.datetime "consented_at", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["status"], name: "index_help_requests_on_status"
  end

  create_table "idea_steps", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.bigint "idea_id", null: false
    t.bigint "user_id"
    t.string "phase", limit: 20, null: false
    t.date "happened_on", null: false
    t.string "office", limit: 150
    t.string "reference_number", limit: 100
    t.text "story"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["idea_id"], name: "index_idea_steps_on_idea_id"
    t.index ["user_id"], name: "index_idea_steps_on_user_id"
  end

  create_table "ideas", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.bigint "user_id"
    t.bigint "place_id", null: false
    t.string "topic", limit: 30, null: false
    t.string "title", limit: 120, null: false
    t.text "concern", null: false
    t.text "solution"
    t.integer "supports_count", default: 0, null: false
    t.integer "comments_count", default: 0, null: false
    t.datetime "hidden_at"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.integer "opposes_count", default: 0, null: false
    t.string "phase", limit: 20, default: "open", null: false
    t.index ["place_id", "supports_count"], name: "index_ideas_on_place_id_and_supports_count"
    t.index ["place_id"], name: "index_ideas_on_place_id"
    t.index ["user_id"], name: "index_ideas_on_user_id"
  end

  create_table "manifesto_items", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.bigint "manifesto_id", null: false
    t.bigint "idea_id"
    t.integer "position", null: false
    t.string "topic", limit: 30, null: false
    t.string "title", limit: 120, null: false
    t.text "concern", null: false
    t.text "solution"
    t.integer "supports_count", null: false
    t.string "progress", limit: 20, default: "not_started", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.integer "opposes_count", default: 0, null: false
    t.index ["idea_id"], name: "index_manifesto_items_on_idea_id"
    t.index ["manifesto_id"], name: "index_manifesto_items_on_manifesto_id"
  end

  create_table "manifestos", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.bigint "place_id", null: false
    t.bigint "user_id"
    t.integer "ideas_count", null: false
    t.integer "residents_count", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["place_id"], name: "index_manifestos_on_place_id"
    t.index ["user_id"], name: "index_manifestos_on_user_id"
  end

  create_table "places", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.bigint "parent_id"
    t.string "kind", limit: 20, null: false
    t.string "name", limit: 100, null: false
    t.string "status", limit: 20, default: "pending", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["parent_id", "name"], name: "index_places_on_parent_id_and_name", unique: true
    t.index ["parent_id"], name: "index_places_on_parent_id"
    t.index ["status", "kind"], name: "index_places_on_status_and_kind"
  end

  create_table "progress_updates", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.bigint "manifesto_item_id", null: false
    t.bigint "user_id", null: false
    t.text "body", null: false
    t.string "source_url", limit: 500
    t.boolean "help_wanted", default: false, null: false
    t.string "progress", limit: 20
    t.datetime "hidden_at"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["manifesto_item_id"], name: "index_progress_updates_on_manifesto_item_id"
    t.index ["user_id"], name: "index_progress_updates_on_user_id"
  end

  create_table "questions", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.bigint "candidate_id", null: false
    t.bigint "user_id", null: false
    t.text "body", null: false
    t.text "answer"
    t.datetime "answered_at"
    t.datetime "hidden_at"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["candidate_id"], name: "index_questions_on_candidate_id"
    t.index ["user_id"], name: "index_questions_on_user_id"
  end

  create_table "reports", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.bigint "user_id", null: false
    t.string "reportable_type", null: false
    t.bigint "reportable_id", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["reportable_type", "reportable_id"], name: "index_reports_on_reportable"
    t.index ["user_id", "reportable_type", "reportable_id"], name: "index_reports_on_user_id_and_reportable_type_and_reportable_id", unique: true
  end

  create_table "sessions", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.bigint "user_id", null: false
    t.string "ip_address"
    t.string "user_agent"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["user_id"], name: "index_sessions_on_user_id"
  end

  create_table "stored_files", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.bigint "idea_id", null: false
    t.bigint "idea_step_id"
    t.string "kind", limit: 20, null: false
    t.string "content_type", limit: 50, null: false
    t.binary "data", size: :medium, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["idea_id"], name: "index_stored_files_on_idea_id"
    t.index ["idea_step_id"], name: "index_stored_files_on_idea_step_id"
  end

  create_table "users", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.string "name", limit: 60, null: false
    t.string "email_address", null: false
    t.string "password_digest", null: false
    t.bigint "place_id", null: false
    t.integer "verification_level", default: 0, null: false
    t.boolean "admin", default: false, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.boolean "coordinator", default: false, null: false
    t.string "voter_registration", limit: 20
    t.index ["email_address"], name: "index_users_on_email_address", unique: true
    t.index ["place_id"], name: "index_users_on_place_id"
  end

  create_table "votes", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.bigint "user_id", null: false
    t.bigint "idea_id", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.integer "value", limit: 1, default: 1, null: false
    t.index ["idea_id"], name: "index_votes_on_idea_id"
    t.index ["user_id", "idea_id"], name: "index_votes_on_user_id_and_idea_id", unique: true
  end

  add_foreign_key "candidate_answers", "candidates"
  add_foreign_key "candidate_answers", "manifesto_items"
  add_foreign_key "candidates", "places"
  add_foreign_key "candidates", "users"
  add_foreign_key "collaborators", "ideas"
  add_foreign_key "collaborators", "users"
  add_foreign_key "comments", "ideas"
  add_foreign_key "comments", "users"
  add_foreign_key "event_signups", "events"
  add_foreign_key "event_signups", "users"
  add_foreign_key "events", "manifesto_items", on_delete: :nullify
  add_foreign_key "events", "places"
  add_foreign_key "events", "users"
  add_foreign_key "idea_steps", "ideas"
  add_foreign_key "idea_steps", "users", on_delete: :nullify
  add_foreign_key "ideas", "places"
  add_foreign_key "ideas", "users"
  add_foreign_key "manifesto_items", "ideas", on_delete: :nullify
  add_foreign_key "manifesto_items", "manifestos"
  add_foreign_key "manifestos", "places"
  add_foreign_key "manifestos", "users", on_delete: :nullify
  add_foreign_key "places", "places", column: "parent_id"
  add_foreign_key "progress_updates", "manifesto_items"
  add_foreign_key "progress_updates", "users"
  add_foreign_key "questions", "candidates"
  add_foreign_key "questions", "users"
  add_foreign_key "reports", "users"
  add_foreign_key "sessions", "users"
  add_foreign_key "stored_files", "idea_steps"
  add_foreign_key "stored_files", "ideas"
  add_foreign_key "users", "places"
  add_foreign_key "votes", "ideas"
  add_foreign_key "votes", "users"
end
