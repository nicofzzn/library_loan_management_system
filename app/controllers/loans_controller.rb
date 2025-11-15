class LoansController < ApplicationController
  include Paginable

  def index
    @loans = paginate(Loan.includes(:member, book_copy: :book))
    render(
      json: { data: @loans, pagination_meta: pagination_meta(@loans) },
      include: {
        member: { only: :name },
        book_copy: {
          only: [],
          include: {
            book: { only: :title }
          }
        }
      }
    )
  end

  # GET /loans/1
  def show
    @loan = Loan.find(params.expect(:id))
    render json: @loan
  end

  # POST /loans
  def create
    loan_params = params.permit(:member_id, :book_id, :due_date)
    @loan = Loan.new(**loan_params, date_borrowed: DateTime.now)

    @loan.save!
    render json: { success: true, data: @loan }, status: :created
  end

  # POST /loans/:id/return
  def return
    @loan = Loan.find(params[:id])
    Loan.return_book(@loan)
    render json: { success: true, data: @loan }, status: :ok
  end
end
