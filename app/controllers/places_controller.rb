class PlacesController < ApplicationController
  allow_unauthenticated_access

  # Finds areas by name.
  def index
    query = Place.sanitize_sql_like(params[:q].to_s.squish.first(100))
    places = query.length < 2 ? [] : Place.approved.kind_area.includes(parent: :parent)
      .where("places.name LIKE ?", "%#{query}%").order(:name).limit(10)
    render json: places.map { |place| place_props(place) }
  end

  # The approved places inside one parent, or the states when no parent is given.
  def options
    places = Place.approved.where(parent_id: params[:parent_id].presence).order(:name)
    render json: places.map { |place| { id: place.id, name: place.name } }
  end

  def show
    place = find_visible_place(params[:id])
    ideas, pages = paginate(place.ideas.visible.ranked.includes(:user, place: { parent: :parent }))
    describe_page title: "Ideas for #{place.full_name}",
      description: "See what people in #{place.name} want, support it, and add your own idea."
    render inertia: "Places/Show", props: {
      place: place_props(place), ideas: ideas.map { |idea| idea_props(idea) }, pages: pages,
      residentsCount: place.users.count, manages: current_user&.manages?(place) || false
    }
  end

  # Short address for "my own area", used where we don't know who is reading.
  def mine
    return redirect_to(ideas_path) unless current_user
    case params[:section]
    when "manifesto" then redirect_to place_manifesto_path(current_user.place)
    when "candidates" then redirect_to place_candidates_path(current_user.place)
    else redirect_to place_path(current_user.place)
    end
  end
end
