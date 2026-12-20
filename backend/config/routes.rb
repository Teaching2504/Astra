Rails.application.routes.draw do
  get "up" => "rails/health#show", as: :rails_health_check

  namespace :api, defaults: { format: :json } do
    namespace :v1 do
      resources :courses, only: %i[index show], param: :slug do
        get :schedules, on: :member
      end

      resources :posts, only: %i[index show], param: :slug

      resources :leads, only: :create
      get :search, to: "search#index"
      get :settings, to: "settings#index"

      match "*path", to: "base#route_not_found", via: :all
    end
  end
end
