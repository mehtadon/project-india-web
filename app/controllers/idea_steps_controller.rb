class IdeaStepsController < ApplicationController
  rate_limit to: 60, within: 1.hour, only: :create, with: :slow_down

  def create
    idea = find_idea(params[:idea_id])
    step = idea.steps.new(params.permit(:phase, :happened_on, :office, :reference_number, :story).merge(user: current_user))
    %w[photo letter].each do |kind|
      step.files.build(idea: idea, kind: kind, upload: params[kind]) if params[kind].respond_to?(:read)
    end
    return redirect_with_errors(idea_work_path(idea), step) unless step.save

    redirect_to idea, notice: t("flash.idea_moved")
  end

  def destroy
    step = IdeaStep.find(params[:id])
    find_idea(step.idea_id)
    step.undo!
    redirect_to idea_work_path(step.idea), notice: t("flash.step_undone"), status: :see_other
  end

  private
    def find_idea(id)
      Idea.find(id).tap { |idea| raise ActiveRecord::RecordNotFound unless current_user.works_on?(idea) }
    end
end
