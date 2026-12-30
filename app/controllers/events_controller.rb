class EventsController < ApplicationController
  allow_unauthenticated_access only: %i[index show]
  before_action :require_verified_user, only: %i[new create]
  rate_limit to: 5, within: 1.hour, only: :create, with: :slow_down

  # Events in one area, or in all of them.
  def index
    place = find_visible_place(params[:place_id]) if params[:place_id]
    events = place ? place.events.listed : Event.listed.joins(:place).merge(Place.approved)
    events = events.includes(place: { parent: :parent })
    upcoming, pages = paginate(events.upcoming)

    describe_page title: place ? "Events in #{place.full_name}" : "Events", description: "Give a few hours to the place where you live."
    render inertia: "Events/Index", props: {
      place: place && place_props(place), events: upcoming.map { |event| event_props(event) }, pages: pages,
      finished: place ? events.finished.limit(10).map { |event| event_props(event) } : []
    }
  end

  def show
    event = Event.includes(place: { parent: :parent }).find(params[:id])
    raise ActiveRecord::RecordNotFound unless event.visible_to?(current_user)

    runs_it = current_user.present? && (event.user_id == current_user.id || current_user.manages?(event.place))
    describe_page title: event.title, description: event.description.truncate(160)
    render inertia: "Events/Show", props: {
      event: event_props(event).merge(description: event.description, author: event.user.name, mine: event.user_id == current_user&.id),
      demand: event.manifesto_item && { id: event.manifesto_item.id, title: event.manifesto_item.title },
      signedUp: current_user.present? && event.event_signups.exists?(user: current_user),
      canCancel: runs_it, volunteers: runs_it ? event.volunteers.order(:name).pluck(:name) : nil
    }
  end

  def new
    items = current_user.place.current_manifesto&.items.to_a
    describe_page title: "Organise an event"
    render inertia: "Events/New", props: {
      demands: items.map { |item| { id: item.id, title: item.title } }, demandId: items.find { |item| item.id == params[:demand].to_i }&.id
    }
  end

  # An event always belongs to the area its author lives in.
  def create
    event = current_user.events.new(params.permit(:title, :description, :organiser, :location, :starts_at, :ends_at, :capacity, :manifesto_item_id))
    event.place = current_user.place
    event.save ? redirect_to(event, notice: t("flash.event_sent")) : redirect_with_errors(new_event_path, event)
  end
end
