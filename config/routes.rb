Rails.application.routes.draw do
  root "pages#home"
  get "shift-your-vote" => "pages#shift_your_vote", as: :shift_your_vote
  get "privacy" => "pages#privacy", as: :privacy

  resource :help_request, only: %i[new create], path: "get-help", path_names: { new: "" }
  resources :thoughts, only: %i[index show], param: :slug

  resources :places, only: %i[index show] do
    get :options, on: :collection
  end
  resources :ideas, only: %i[index new create show destroy] do
    resource :support, only: %i[create destroy]
    resources :comments, only: %i[create destroy], shallow: true
  end
  resources :reports, only: :create

  resource :registration, only: %i[new create], path: "sign-up", path_names: { new: "" }
  resource :session, only: %i[new create destroy], path: "sign-in", path_names: { new: "" }
  resource :account, only: %i[show update destroy]
  resources :passwords, only: %i[new create edit update], param: :token
  resources :verifications, only: %i[create show], param: :token

  namespace :admin do
    root "dashboard#show"
    resources :places, only: :update do
      post :merge, on: :member
    end
    resources :moderations, only: :create
    resources :help_requests, only: %i[update destroy]
  end

  # Addresses from the earlier static site.
  get "blog", to: redirect("/thoughts")
  get "blog/:slug", to: redirect("/thoughts/%{slug}")
  get "join", to: redirect("/sign-up")

  get "up" => "rails/health#show", as: :rails_health_check
end
