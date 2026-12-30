class SupportsController < ApplicationController
  before_action :require_verified_user, :set_idea

  def create
    @idea.supports.create!(user: current_user) unless @idea.supports.exists?(user: current_user)
    redirect_to @idea, status: :see_other
  rescue ActiveRecord::RecordNotUnique
    redirect_to @idea, status: :see_other
  rescue ActiveRecord::RecordInvalid => error
    redirect_to @idea, alert: error.record.errors.full_messages.to_sentence, status: :see_other
  end

  def destroy
    @idea.supports.find_by(user: current_user)&.destroy!
    redirect_to @idea, status: :see_other
  end

  private
    def set_idea
      @idea = Idea.find(params[:idea_id])
      raise ActiveRecord::RecordNotFound unless @idea.visible_to?(current_user)
    end
end
