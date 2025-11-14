class MembersController < ApplicationController
  include Paginable

  # GET /members
  def index
    @members = paginate(Member.all)

    render json: { data: @members, pagination_meta: pagination_meta(@members) }
  end

  # GET /members/1
  def show
    @member = Member.find(params.expect(:id))
    render json: { data: @member }
  end

  # POST /members
  def create
    id_card_number, name, email = params.expect(:id_card_number, :name, :email)
    @member = Member.new(id_card_number:, name:, email:)
    @member.save!
    render json: { success: true, data: @member }, status: :created
  end
end
