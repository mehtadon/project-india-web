# Keeps a visitor's vote while they sign up or sign in.
module PendingVote
  private
    def remember_vote(idea, value)
      session[:pending_vote] = { "idea_id" => idea.id, "value" => value }
    end

    # Fills in the visitor's likely area on the sign-up page.
    def pending_vote_props
      idea = pending_idea or return
      { title: idea.title, stateId: idea.place.parent.parent_id, cityId: idea.place.parent_id, areaId: idea.place_id }
    end

    # Gives the kept vote and returns its idea, unless the person turns out to live elsewhere.
    def cast_pending_vote(user)
      idea = pending_idea
      value = session.delete(:pending_vote)&.fetch("value")
      return if idea.nil? || idea.closed? || user.place_id != idea.place_id

      idea.vote!(user, value)
      idea
    end

    def pending_idea
      idea = Idea.visible.find_by(id: session[:pending_vote]["idea_id"]) if session[:pending_vote]
      idea if idea&.place&.approved?
    end
end
