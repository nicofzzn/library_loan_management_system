class LoansController < ApplicationController
  include Paginable

  def index
    @loans = paginate(Loan.all)
    render json: { data: @loans, pagination_meta: pagination_meta(@loans) }
  end

  # GET /loans/1
  def show
    @loan = Loan.find(params.expect(:id))
    render json: @loan
  end

  # POST /loans
  def create
    member_id, book_copy_id, date_borrowed, due_date = params.expect(:member_id, :book_copy_id, :date_borrowed, :due_date)
    @loan = Loan.new(member_id:, book_copy_id:, date_borrowed:, due_date:)

    @loan.save!
    render json: @loan, status: :created
  end

  # POST /loans/:id/return
  def return
    Loan.return_book(@loan)
    render json: @loan, status: :ok
  end
end
