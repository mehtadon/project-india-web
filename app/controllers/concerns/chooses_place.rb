# Reads the area someone picked from the lists, or adds the names they typed.
module ChoosesPlace
  private
    def chosen_place
      state = Place.approved.kind_state.find_by(id: params[:state_id])
      city = pick(state, params[:city_id], params[:city_name])
      pick(city, params[:area_id], params[:area_name])
    end

    def pick(parent, id, name)
      return if parent.nil?
      id.present? ? parent.children.approved.find_by(id: id) : Place.find_or_suggest(parent: parent, name: name)
    end
end
