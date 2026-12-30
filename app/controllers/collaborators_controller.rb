class CollaboratorsController < ApplicationController
  rate_limit to: 30, within: 1.hour, only: :create, with: :slow_down

  def create
    idea = Idea.find(params[:idea_id])
    require_manager_of(idea.place)

    user = User.find_by(email_address: params[:email_address].to_s.strip.downcase)
    return redirect_to(idea_work_path(idea), alert: t("flash.no_such_account")) unless user

    collaborator = idea.collaborators.new(user: user)
    if collaborator.save
      redirect_to idea_work_path(idea), notice: t("flash.collaborator_added")
    else
      redirect_to idea_work_path(idea), alert: collaborator.errors.full_messages.to_sentence
    end
  end

  # People can also step back themselves.
  def destroy
    collaborator = Collaborator.find(params[:id])
    idea = collaborator.idea
    raise ActiveRecord::RecordNotFound unless collaborator.user_id == current_user.id || current_user.manages?(idea.place)

    collaborator.destroy!
    redirect_to current_user.works_on?(idea) ? idea_work_path(idea) : idea_path(idea), notice: t("flash.collaborator_removed"), status: :see_other
  end
end
