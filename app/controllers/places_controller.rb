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
    place = Place.kind_area.find(params[:id])
    raise ActiveRecord::RecordNotFound unless place.visible_to?(current_user)

    ideas, pages = paginate(place.ideas.visible.ranked.includes(:user, place: { parent: :parent }))
    describe_page title: "Ideas for #{place.full_name}",
      description: "See what people in #{place.name} want, support it, and add your own idea."
    render inertia: "Places/Show", props: {
      place: place_props(place), ideas: ideas.map { |idea| idea_props(idea) }, pages: pages,
      residentsCount: place.users.count
    }
  end
end
