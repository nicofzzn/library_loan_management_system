# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end

Faker::Config.random = Random.new(42)

# Create Books
50.times do
  Book.create(
    isbn: Faker::Alphanumeric.unique.alphanumeric(number: 13),
    title: Faker::Book.unique.title,
    stock: rand(1..10)
  )
end

30.times do
  first_name = Faker::Name.unique.first_name
  last_name = Faker::Name.unique.last_name
  name = first_name + " " + last_name
  email = first_name.downcase + last_name.downcase + "@mail.com"
  Member.create(
    id_card_number: Faker::Alphanumeric.unique.alphanumeric(number: 10),
    name: name,
    email: email
  )
end

Member.take(20).each do |member|
  book = Book.all.sample
  book_copy = book.book_copies.available.first
  date_borrowed = DateTime.now
  Loan.create(member:, book_copy:, date_borrowed:, due_date: date_borrowed + rand(1...30).days)
end
