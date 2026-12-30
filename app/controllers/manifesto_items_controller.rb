class ManifestoItemsController < ApplicationController
  allow_unauthenticated_access

  def show
    item = ManifestoItem.find(params[:id])
    place = find_visible_place(item.place.id)
    updates, pages = paginate(ProgressUpdate.visible.where(manifesto_item: item.versions).includes(:user).order(created_at: :desc))
    answers = item.answers.index_by(&:candidate_id)

    describe_page title: item.title, description: item.concern.truncate(160)
    render inertia: "Manifestos/Item", props: {
      place: place_props(place), item: item_props(item).merge(concern: item.concern, solution: item.solution),
      answers: place.candidates.listed.filter_map { |candidate|
        candidate_props(candidate).merge(answer: answer_props(answers[candidate.id])) if answers[candidate.id] || candidate.active?
      },
      updates: updates.map { |update| update_props(update) }, pages: pages,
      events: Event.listed.upcoming.where(manifesto_item: item.versions).limit(5).map { |event| event_props(event) },
      progressOptions: ManifestoItem::PROGRESS,
      canUpdate: current_user.present? && ProgressUpdate.allowed?(current_user, place), manages: current_user&.manages?(place) || false
    }
  end

  private
    def update_props(update)
      {
        id: update.id, body: update.body, sourceUrl: update.source_url, helpWanted: update.help_wanted?, progress: update.progress,
        author: update.user.name, createdAt: update.created_at.iso8601, mine: update.user_id == Current.user&.id
      }
    end
end
