class Book < ApplicationRecord
  has_many :book_copies

  validates :title, :isbn, :stock, presence: true
  validates :isbn, uniqueness: true
  validates :stock, numericality: { only_integer: true, greater_than_or_equal_to: 0 }

  after_create :create_copies

  private
    def create_copies
      copies = Array.new(stock, { status: BookCopy.statuses[:available] })
      book_copies.create!(copies)
    end
end
