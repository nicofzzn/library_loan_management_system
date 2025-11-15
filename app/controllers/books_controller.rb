class BooksController < ApplicationController
  include Paginable

  # GET /books
  def index
    @books = paginate(Book.all)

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
