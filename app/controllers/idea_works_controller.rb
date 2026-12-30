# Where the people working on an idea move it forward.
class IdeaWorksController < ApplicationController
  include IdeaStory

  def show
    idea = Idea.find(params[:idea_id])
    raise ActiveRecord::RecordNotFound unless current_user.works_on?(idea)

    describe_page title: "Work on: #{idea.title}"
    render inertia: "Ideas/Work", props: {
      idea: idea_props(idea), phases: Idea::PHASES, needsReason: IdeaStep::NEEDS_REASON, today: Date.current.iso8601,
      steps: public_steps(idea), letters: letters(idea), canAddPeople: current_user.manages?(idea.place),
      people: idea.collaborators.includes(:user).map { |person| { id: person.id, name: person.user.name, me: person.user_id == current_user.id } }
    }
  end
end
