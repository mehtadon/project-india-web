class Admin::DashboardController < Admin::BaseController
  include ModerationQueue

  def show
    describe_page title: "Admin"
    render inertia: "Admin", props: {
      counts: { people: User.count, ideas: Idea.count, areas: Place.approved.kind_area.count },
      places: pending_places, reported: reported_posts, hidden: hidden_posts, helpRequests: help_requests,
      waiting: waiting, coordinators: coordinators
    }
  end

  private
    def pending_places
      Place.pending.includes(parent: :parent).order(:created_at).limit(50).map do |place|
        twins = Place.where(parent_id: place.parent_id).where.not(id: place.id).order(:name).limit(500)
        place_props(place).merge(
          peopleCount: place.users.count, mergeOptions: twins.map { |twin| { id: twin.id, name: twin.name } }
        )
      end
    end

    # Areas with candidates or events to check.
    def waiting
      candidates = Candidate.visible.pending.group(:place_id).count
      events = Event.visible.pending.group(:place_id).count
      Place.where(id: candidates.keys | events.keys).includes(parent: :parent).order(:name).map do |place|
        place_props(place).merge(candidatesCount: candidates.fetch(place.id, 0), eventsCount: events.fetch(place.id, 0))
      end
    end

    def coordinators
      User.where(coordinator: true).includes(place: { parent: :parent }).order(:name).map do |user|
        { id: user.id, name: user.name, place: place_props(user.place) }
      end
    end

    def help_requests
      HelpRequest.order(Arel.sql("FIELD(status, 'open', 'contacted', 'done')"), :created_at).limit(100).map do |request|
        {
          id: request.id, name: request.name, contact: request.contact, location: request.location,
          topic: request.topic, message: request.message, status: request.status, createdAt: request.created_at.iso8601
        }
      end
    end
end
