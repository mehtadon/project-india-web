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
        supportsCount: idea.supports_count, commentsCount: idea.comments_count,
        author: idea.user.name, createdAt: idea.created_at.iso8601, place: place_props(idea.place),
        mine: idea.user_id == Current.user&.id
      }
    end

    def comment_props(comment)
      {
        id: comment.id, body: comment.body, author: comment.user.name,
        createdAt: comment.created_at.iso8601, mine: comment.user_id == Current.user&.id
      }
    end
end
