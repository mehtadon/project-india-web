# Lists a candidate who hasn't joined, so that everyone standing is shown.
class ListedCandidatesController < ApplicationController
  def create
    place = Place.kind_area.find(params[:place_id])
    require_manager_of(place)

    candidate = place.candidates.new(params.permit(:name, :party).merge(status: "approved"))
    candidate.save ? redirect_to(place_management_path(place), notice: t("flash.candidate_listed")) : redirect_with_errors(place_management_path(place), candidate)
  end
end
