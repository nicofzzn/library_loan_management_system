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

ActiveRecord::Schema[8.1].define(version: 2025_11_13_004937) do
  create_table "book_copies", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.bigint "book_id", null: false
    t.string "status", null: false
    t.index ["book_id"], name: "index_book_copies_on_book_id"
  end

  create_table "books", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.string "isbn", null: false
    t.integer "stock", null: false
    t.string "title", null: false
    t.index ["isbn"], name: "index_books_on_isbn", unique: true
  end

  create_table "loans", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.bigint "book_copy_id", null: false
    t.datetime "date_borrowed", null: false
    t.datetime "date_returned"
    t.datetime "due_date", null: false
    t.bigint "member_id", null: false
    t.index ["book_copy_id"], name: "index_loans_on_book_copy_id"
    t.index ["member_id"], name: "index_loans_on_member_id"
  end

  create_table "members", charset: "utf8mb4", collation: "utf8mb4_0900_ai_ci", force: :cascade do |t|
    t.string "email", null: false
    t.string "id_card_number", null: false
    t.string "name", null: false
    t.index ["email"], name: "index_members_on_email", unique: true
    t.index ["id_card_number"], name: "index_members_on_id_card_number", unique: true
  end

  add_foreign_key "book_copies", "books"
  add_foreign_key "loans", "book_copies"
  add_foreign_key "loans", "members"
end
