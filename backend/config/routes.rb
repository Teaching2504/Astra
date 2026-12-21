Rails.application.routes.draw do
  devise_for :admin_users, ActiveAdmin::Devise.config
  post "admin/editor_uploads", to: "admin/editor_uploads#create", as: :admin_editor_uploads
  ActiveAdmin.routes(self)
  get "up" => "rails/health#show", as: :rails_health_check

  namespace :api, defaults: { format: :json } do
    namespace :v1 do
      resources :courses, only: %i[index show], param: :slug do
        get :schedules, on: :member
      end

      resources :posts, only: %i[index show], param: :slug

      resources :leads, only: :create
      post :chat, to: "chat#create"

      scope :auth, controller: :auth, as: :auth do
        post :register
        post :login
        delete :logout
        get :me
      end
      get :search, to: "search#index"
      get :settings, to: "settings#index"

      match "*path", to: "base#route_not_found", via: :all
    end
  end
end
