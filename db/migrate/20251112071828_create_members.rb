class CreateMembers < ActiveRecord::Migration[8.1]
  def change
    create_table :members do |t|
      t.string :id_card_number, null: false
      t.string :name, null: false
      t.string :email, null: false
    end

    add_index :members, :id_card_number, unique: true
    add_index :members, :email, unique: true
  end
end
