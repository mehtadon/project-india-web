class VotesController < ApplicationController
  include PendingVote

  allow_unauthenticated_access only: :create
  before_action :set_idea
  rate_limit to: 100, within: 1.hour, with: :slow_down

  # Visitors vote first and sign up after, so that a form isn't the first thing they meet.
  def create
    value = params[:value].to_i
    raise ActiveRecord::RecordNotFound unless Vote::VALUES.include?(value)
    return redirect_to(@idea, alert: t("flash.vote_closed"), status: :see_other) if @idea.closed?

    unless current_user
      remember_vote(@idea, value)
      return redirect_to(new_registration_path, status: :see_other)
    end

    @idea.vote!(current_user, value)
    redirect_to @idea, notice: (t("flash.vote_waiting") unless current_user.verified?), status: :see_other
  rescue ActiveRecord::RecordInvalid => error
    redirect_to @idea, alert: error.record.errors.full_messages.to_sentence, status: :see_other
  end

  def destroy
    @idea.withdraw_vote!(current_user) unless @idea.closed?
    redirect_to @idea, status: :see_other
  end

  private
    def set_idea
      @idea = Idea.find(params[:idea_id])
      raise ActiveRecord::RecordNotFound unless @idea.visible_to?(current_user)
    end
end
