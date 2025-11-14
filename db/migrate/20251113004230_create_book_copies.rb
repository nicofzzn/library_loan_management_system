class CreateBookCopies < ActiveRecord::Migration[8.1]
  def change
    create_table :book_copies do |t|
      t.references :book, null: false, foreign_key: true
      t.string :status, null: false
    end
  end
end
