class Member < ApplicationRecord
  validates :id_card_number, :name, :email, presence: true
  validates :id_card_number, :email, uniqueness: true
  validates :email, format: { with: URI::MailTo::EMAIL_REGEXP }
end
