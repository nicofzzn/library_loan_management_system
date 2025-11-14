require "test_helper"

class BookCopiesControllerTest < ActionDispatch::IntegrationTest
  setup do
    @book_copy = book_copies(:one)
  end

  test "should get index" do
    get book_copies_url, as: :json
    assert_response :success
  end

  test "should create book_copy" do
    assert_difference("BookCopy.count") do
      post book_copies_url, params: { book_copy: { status: @book_copy.status } }, as: :json
    end

    assert_response :created
  end

  test "should show book_copy" do
    get book_copy_url(@book_copy), as: :json
    assert_response :success
  end

  test "should update book_copy" do
    patch book_copy_url(@book_copy), params: { book_copy: { status: @book_copy.status } }, as: :json
    assert_response :success
  end

  test "should destroy book_copy" do
    assert_difference("BookCopy.count", -1) do
      delete book_copy_url(@book_copy), as: :json
    end

    assert_response :no_content
  end
end
