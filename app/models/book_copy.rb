class BookCopy < ApplicationRecord
  belongs_to :book
  has_many :loans

  enum :status, { available: :available, on_loan: :on_loan }
end
