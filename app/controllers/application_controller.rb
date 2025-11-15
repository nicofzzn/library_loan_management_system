class ApplicationController < ActionController::API
  before_action do
    sleep(0.3)
  end
  rescue_from ActiveRecord::RecordNotFound, with: :not_found
  rescue_from ActiveRecord::RecordInvalid, with: :unprocessable_entity
  rescue_from ActionController::ParameterMissing, with: :bad_request
  # rescue_from StandardError, with: :internal_server_error

  def route_not_found
    render(
      json: { success: false, errors: { base: "Route not found" } },
      status: :not_found
    )
  end

  private
    def bad_request(e)
      render(
        json: { success: false, errors: { base: e } },
        status: :bad_request
      )
    end

    def not_found(e)
      render(
        json: { success: false, errors: { base: e } },
        status: :not_found
      )
    end

    def unprocessable_entity(e)
      render(
        json: {
          success: false,
          errors: e.record.errors
        },
        status: :unprocessable_entity
      )
    end

    def internal_server_error(e)
      render(
        json: { success: false, errors: { base: "Something went wrong" } },
        status: :internal_server_error
      )
    end
end
