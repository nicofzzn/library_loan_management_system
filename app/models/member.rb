class Member < ApplicationRecord
  has_many :loans

  validates :id_card_number, :name, :email, presence: true
  validates :id_card_number, :email, uniqueness: true
  validates :email, format: { with: URI::MailTo::EMAIL_REGEXP }

  def on_going_loan
    self.loans.where(date_returned: nil)
  end
end
