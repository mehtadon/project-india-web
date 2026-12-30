# Turns records into the plain data that React pages receive.
module Props
  extend ActiveSupport::Concern

  private
    def place_props(place)
      { id: place.id, name: place.name, fullName: place.full_name, parentName: place.parent&.full_name, kind: place.kind, pending: place.pending? }
    end

    def idea_props(idea)
      {
        id: idea.id, title: idea.title, topic: idea.topic, concern: idea.concern, solution: idea.solution,
        phase: idea.phase, closed: idea.closed?,
        supportsCount: idea.supports_count, opposesCount: idea.opposes_count, commentsCount: idea.comments_count,
        author: idea.user&.name, createdAt: idea.created_at.iso8601, place: place_props(idea.place),
        mine: idea.user_id.present? && idea.user_id == Current.user&.id
      }
    end

    def comment_props(comment)
      {
        id: comment.id, body: comment.body, author: comment.user.name,
        createdAt: comment.created_at.iso8601, mine: comment.user_id == Current.user&.id
      }
    end

    def item_props(item)
      {
        id: item.id, position: item.position, title: item.title, topic: item.topic, progress: item.progress,
        supportsCount: item.supports_count, opposesCount: item.opposes_count, ideaId: item.idea_id
      }
    end

    def candidate_props(candidate)
      {
        id: candidate.id, name: candidate.name, party: candidate.party, status: candidate.status,
        joined: candidate.user_id.present?, mine: candidate.user_id.present? && candidate.user_id == Current.user&.id
      }
    end

    def answer_props(answer)
      answer && { stance: answer.stance, note: answer.note, updatedAt: answer.updated_at.iso8601 }
    end

    def event_props(event)
      {
        id: event.id, title: event.title, organiser: event.organiser, location: event.location, status: event.status,
        startsAt: event.starts_at.iso8601, endsAt: event.ends_at.iso8601, over: event.over?, full: event.full?,
        capacity: event.capacity, volunteersCount: event.event_signups_count, place: place_props(event.place)
      }
    end
end
