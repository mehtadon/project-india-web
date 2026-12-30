# Reads the area someone picked from the lists, or adds the names they typed.
# An area can be typed only in a city with no areas listed, such as one that was just typed itself.
module ChoosesPlace
  private
    def chosen_place
      state = Place.approved.kind_state.find_by(id: params[:state_id])
      city = pick(state, params[:city_id], params[:city_name])
      pick(city, params[:area_id], params[:area_name])
    end

    def pick(parent, id, name)
      return if parent.nil?
      return parent.children.approved.find_by(id: id) if id.present?
      return if parent.kind_city? && parent.children.approved.exists?

      Place.find_or_suggest(parent: parent, name: name)
    end
end
