Rails.application.routes.draw do
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  # get "up" => "rails/health#show", as: :rails_health_check

  # Defines the root path route ("/")
  # root "posts#index"

  namespace :books do
    get "", to: "index"
    post "", to: "create"
    get ":id", to: "show"
  end

  namespace :members do
    get "", to: "index"
    post "", to: "create"
    get ":id", to: "show"
  end

  namespace :loans do
    get "", to: "index"
    post "", to: "create"
    get ":id", to: "show"
    post ":id/return", to: "return"
  end

  match "*unmatched", to: "application#route_not_found", via: :all
end
