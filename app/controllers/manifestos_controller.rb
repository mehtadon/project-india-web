class ManifestosController < ApplicationController
  allow_unauthenticated_access only: :show

  # Either one version by its own id, or the latest one of an area.
  def show
    place = find_visible_place(params[:place_id] || Manifesto.find(params[:id]).place_id)
    manifesto = params[:id] ? place.manifestos.find(params[:id]) : place.current_manifesto
    versions = place.manifestos.newest_first.limit(20)

    describe_page title: "Manifesto of #{place.full_name}",
      description: "What the people of #{place.name} ask of their candidates, and what has been done so far."
    render inertia: "Manifestos/Show", props: {
      place: place_props(place), manifesto: manifesto && manifesto_props(manifesto),
      versions: versions.map { |version| { id: version.id, createdAt: version.created_at.iso8601 } },
      manages: current_user&.manages?(place) || false
    }
  end

  def create
    place = Place.kind_area.find(params[:place_id])
    require_manager_of(place)
    Manifesto.publish!(place: place, user: current_user, idea_ids: Array(params[:idea_ids]))
    redirect_to place_manifesto_path(place), notice: t("flash.manifesto_published")
  rescue ActiveRecord::RecordInvalid
    redirect_to place_management_path(place), alert: t("flash.manifesto_empty")
  end

  def destroy
    manifesto = Manifesto.find(params[:id])
    require_manager_of(manifesto.place)
    return redirect_to(manifesto, alert: t("flash.manifesto_kept"), status: :see_other) unless manifesto.withdrawable?

    manifesto.destroy!
    redirect_to place_management_path(manifesto.place), notice: t("flash.manifesto_withdrawn"), status: :see_other
  end

  private
    def manifesto_props(manifesto)
      items = manifesto.items.includes(:answers)
      public_ids = manifesto.place.candidates.listed.ids
      {
        id: manifesto.id, createdAt: manifesto.created_at.iso8601,
        ideasCount: manifesto.ideas_count, residentsCount: manifesto.residents_count,
        items: items.map do |item|
          answers = item.answers.select { |answer| public_ids.include?(answer.candidate_id) }
          item_props(item).merge(answers: CandidateAnswer::STANCES.index_with { |stance| answers.count { |answer| answer.stance == stance } })
        end
      }
    end
end
