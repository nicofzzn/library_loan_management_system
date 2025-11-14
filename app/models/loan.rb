class Loan < ApplicationRecord
  belongs_to :book_copy
  belongs_to :member

  validates :member_id, :book_copy_id, :date_borrowed, :due_date, presence: true
  validate :book_copy_status, on: :create
  validate :multiple_active_loan, on: :create
  validate :loan_duration, on: :create
  validate :loan_status, on: :return_book

  MAXIMUM_LOAN_DURATION = 30

  after_create do
    self.book_copy.on_loan!
  end

  def self.return_book(loan)
    if loan.valid?(:return_book)
      loan.update!(date_returned: DateTime.now)
      loan.book_copy.available!
    else
      raise ActiveRecord::RecordInvalid.new(loan)
    end
  end

  private
    def book_copy_status
      errors.add(:book_copy_id, "is not available") if self.book_copy.on_loan?
    end

    def multiple_active_loan
      errors.add(:member_id, "cannot have multiple active loan") if self.member.on_going_loan.present?
    end

    def loan_duration
      if (self.due_date - self.date_borrowed) > MAXIMUM_LOAN_DURATION.days.in_seconds
        errors.add(:due_date, "cannot loan more than #{MAXIMUM_LOAN_DURATION} days")
      end
    end

    def loan_status
      errors.add(:book_copy_id, "has already returned") if self.date_returned.present?
    end
end
