class CreateBooks < ActiveRecord::Migration[8.1]
  def change
    create_table :books do |t|
      t.string :title, null: false
      t.string :isbn, null: false
      t.integer :stock, null: false
    end

    add_index :books, :isbn, unique: true
  end
end
