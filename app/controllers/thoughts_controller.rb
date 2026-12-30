class ThoughtsController < ApplicationController
  allow_unauthenticated_access

  def index
    describe_page title: "Thoughts", description: "The ideas behind voting where you live."
    render inertia: "Thoughts/Index", props: { thoughts: Thought.all.map(&:summary) }
  end

  def show
    thought = Thought.find(params[:slug])
    describe_page title: thought.title, description: thought.description, image: thought.image
    render inertia: "Thoughts/Show", props: { thought: thought.summary.merge(content: thought.content) }
  end
end
