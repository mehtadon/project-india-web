class Admin::DashboardController < Admin::BaseController
  def show
    describe_page title: "Admin"
    render inertia: "Admin", props: {
      counts: { people: User.count, ideas: Idea.count, areas: Place.approved.kind_area.count },
      places: pending_places, reported: reported, hidden: hidden, helpRequests: help_requests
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

    def reported
      Report.group(:reportable_type, :reportable_id).order(Arel.sql("COUNT(*) DESC")).limit(100).count
        .filter_map do |(type, id), count|
          record = type.constantize.visible.find_by(id: id)
          content_props(record).merge(reports: count) if record
        end
    end

    def hidden
      [ Idea, Comment ].flat_map { |model| model.where.not(hidden_at: nil).order(hidden_at: :desc).limit(25).to_a }
        .map { |record| content_props(record) }
    end

    def content_props(record)
      idea = record.is_a?(Comment) ? record.idea : record
      {
        type: record.model_name.element, id: record.id, author: record.user.name, ideaId: idea.id,
        text: record.is_a?(Comment) ? record.body : "#{record.title}\n#{record.concern}\n#{record.solution}".strip
      }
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
