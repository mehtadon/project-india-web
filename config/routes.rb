Rails.application.routes.draw do
  root "pages#home"
  get "shift-your-vote" => "pages#shift_your_vote", as: :shift_your_vote
  get "privacy" => "pages#privacy", as: :privacy

  resource :help_request, only: %i[new create], path: "get-help", path_names: { new: "" }
  resources :thoughts, only: %i[index show], param: :slug

  resources :places, only: %i[index show] do
    get :options, on: :collection
    resource :manifesto, only: %i[show create]
    resource :management, only: :show, path: "manage"
    resources :candidates, only: %i[index new create]
    resources :listed_candidates, only: :create
    resources :events, only: :index
  end
  get "my-area(/:section)" => "places#mine", as: :my_area

  resources :ideas, only: %i[index new create show destroy] do
    resource :vote, only: %i[create destroy]
    resource :work, only: :show, controller: "idea_works"
    resources :steps, only: %i[create destroy], controller: "idea_steps", shallow: true
    resources :collaborators, only: %i[create destroy], shallow: true
    resources :comments, only: %i[create destroy], shallow: true
  end

  resources :files, only: :show, controller: "stored_files"

  resources :manifestos, only: %i[show destroy]
  resources :manifesto_items, only: :show, path: "demands" do
    resources :progress_updates, only: %i[create destroy], path: "updates", shallow: true
  end
  resources :candidates, only: %i[show edit update] do
    resource :decision, only: :update, controller: "candidate_decisions"
    resources :questions, only: %i[create update destroy], shallow: true
  end
  resources :events, only: %i[index new create show] do
    resource :decision, only: :update, controller: "event_decisions"
    resource :signup, only: %i[create destroy], controller: "event_signups"
    resource :cancellation, only: :create, controller: "event_cancellations"
  end

  resources :reports, only: :create
  resources :moderations, only: :create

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
    resources :coordinators, only: %i[create destroy]
    resources :help_requests, only: %i[update destroy]
  end

  # Addresses from the earlier static site.
  get "blog", to: redirect("/thoughts")
  get "blog/:slug", to: redirect("/thoughts/%{slug}")
  get "join", to: redirect("/sign-up")

  get "up" => "rails/health#show", as: :rails_health_check
end
