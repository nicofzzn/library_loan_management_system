class MembersController < ApplicationController
  include Paginable

  # GET /members
  def index
    if params[:page] == "-1"
      @members = Member.page(1).per(Member.count)
    else
      @members = paginate(Member.all)
    end

    render json: { data: @members, pagination_meta: pagination_meta(@members) }
  end

  # GET /members/1
  def show
    @member = Member.find(params.expect(:id))
    render json: { data: @member }
  end

  # POST /members
  def create
    member_params = params.permit(:id_card_number, :name, :email)
    @member = Member.new(member_params)
    @member.save!
    render json: { success: true, data: @member }, status: :created
  end
end
