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
    places = Place.approved.where(parent_id: params[:parent_id].presence).pluck(:id, :name).sort_by { |_, name| Place.sort_key(name) }
    render json: places.map { |id, name| { id: id, name: name } }
  end

  def show
    place = find_visible_place(params[:id])
    ideas, pages = paginate(place.ideas.visible.unfinished_first.ranked.includes(:user, place: { parent: :parent }))
    describe_page title: "Ideas for #{place.full_name}",
      description: "See what people in #{place.name} want, vote on it, and add your own idea."
    render inertia: "Places/Show", props: {
      place: place_props(place), ideas: ideas.map { |idea| idea_props(idea) }, pages: pages,
      residentsCount: place.users.count, registration: registration_counts(place), manages: current_user&.manages?(place) || false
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
  private
    # Left out while only a few people have answered, so that nobody can be singled out.
    def registration_counts(place)
      counts = place.users.where.not(voter_registration: nil).group(:voter_registration).count
      { here: counts.fetch("here", 0), notYet: counts.fetch("not_yet", 0) } if counts.values.sum >= SMALL_GROUP
    end
end
