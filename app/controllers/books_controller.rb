class BooksController < ApplicationController
  include Paginable

  # GET /books
  def index
    if params[:page] == "-1"
      @books = Book.page(1).per(Book.count)
    else
      @books = paginate(Book.all)
    end

    render json: { data: @books, pagination_meta: pagination_meta(@books) }
  end

  # GET /books/1
  def show
    @book = Book.find(params.expect(:id))
    render json: { data: @book }
  end

  # POST /books
  def create
    book_params = params.permit(:title, :isbn, :stock)
    @book = Book.new(book_params)
    @book.save!
    render json: { success: true, data: @book }, status: :created
  end
end
