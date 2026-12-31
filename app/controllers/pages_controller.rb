class PagesController < ApplicationController
  allow_unauthenticated_access

  def home
    describe_page title: "Vote where you live",
      description: "A ward develops when its people demand it. Vote where you live, and raise your concerns together."
    render inertia: "Home"
  end

  def shift_your_vote
    describe_page title: "Shift your vote",
      description: "How to move your voter registration to the place where you live, or register for the first time, in simple steps."
    render inertia: "ShiftYourVote"
  end

  def privacy
    describe_page title: "Privacy", description: "What we store about you, why, and how to remove it."
    render inertia: "Privacy"
  end
end
