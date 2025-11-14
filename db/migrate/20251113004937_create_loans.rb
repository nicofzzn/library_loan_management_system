class CreateLoans < ActiveRecord::Migration[8.1]
  def change
    create_table :loans do |t|
      t.references :member, null: false, foreign_key: true
      t.references :book_copy, null: false, foreign_key: true
      t.datetime :date_borrowed, null: false
      t.datetime :due_date, null: false
      t.datetime :date_returned
    end
  end
end
