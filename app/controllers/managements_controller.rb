# Where admins and coordinators look after one area.
class ManagementsController < ApplicationController
  include ModerationQueue

  def show
    place = Place.kind_area.find(params[:place_id])
    require_manager_of(place)

    describe_page title: "Look after #{place.name}"
    render inertia: "Manage", props: {
      place: place_props(place), choices: choices(place), maxItems: Manifesto::MAX_ITEMS,
      candidates: place.candidates.visible.order(Arel.sql("FIELD(status, 'pending', 'elected', 'approved', 'past')"), :name)
        .map { |candidate| candidate_props(candidate).merge(statement: candidate.statement) },
      events: place.events.visible.pending.order(:starts_at).map { |event| event_props(event).merge(description: event.description) },
      reported: reported_posts(place), hidden: hidden_posts(place)
    }
  end

  private
    def choices(place)
      Manifesto.choices_for(place).map { |idea| idea.slice(:id, :title).merge(supportsCount: idea.supports_count) }
    end
end
