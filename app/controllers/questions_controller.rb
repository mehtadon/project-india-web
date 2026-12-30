class QuestionsController < ApplicationController
  before_action :require_verified_user, except: :destroy
  rate_limit to: 10, within: 1.hour, only: :create, with: :slow_down

  def create
    candidate = Candidate.find(params[:candidate_id])
    raise ActiveRecord::RecordNotFound unless candidate.active? && candidate.user_id && candidate.visible_to?(current_user)
    require_resident_of(candidate.place)
    return if performed?

    question = candidate.questions.new(user: current_user, body: params[:body])
    question.save ? redirect_to(candidate, notice: t("flash.question_asked")) : redirect_with_errors(candidate_path(candidate), question)
  end

  # Only the candidate who was asked can answer.
  def update
    question = Question.visible.joins(:candidate).where(candidates: { user_id: current_user.id }).find(params[:id])
    raise ActiveRecord::RecordNotFound unless question.candidate.active?

    if question.update(answer: params[:answer].to_s.strip.presence, answered_at: Time.current)
      redirect_to question.candidate, notice: t("flash.question_answered")
    else
      redirect_with_errors candidate_path(question.candidate), question
    end
  end

  def destroy
    question = current_user.questions.find(params[:id])
    question.destroy!
    redirect_to question.candidate, notice: t("flash.post_deleted"), status: :see_other
  end
end
