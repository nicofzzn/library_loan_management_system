class Book < ApplicationRecord
  validates :title, :isbn, :stock, presence: true
  validates :isbn, uniqueness: true
  validates :stock, numericality: { only_integer: true, greater_than_or_equal_to: 0 }
end
