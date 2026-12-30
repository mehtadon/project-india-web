class CandidateDecisionsController < ApplicationController
  def update
    candidate = Candidate.find(params[:candidate_id])
    require_manager_of(candidate.place)

    case params[:decision]
    when "approve" then approve(candidate)
    when "decline" then decline(candidate)
    when "elect" then candidate.elect! unless candidate.pending?
    when "past" then candidate.past! unless candidate.pending?
    # Only for listings nobody has joined, such as when that person now has their own page.
    when "remove" then candidate.destroy! unless candidate.user
    end
    redirect_back_or_to place_management_path(candidate.place), notice: t("flash.saved"), status: :see_other
  rescue ActiveRecord::RecordInvalid => error
    redirect_back_or_to place_management_path(candidate.place), alert: error.record.errors.full_messages.to_sentence, status: :see_other
  end

  private
    def approve(candidate)
      return unless candidate.pending?
      candidate.approved!
      NoticeMailer.notify(:candidate_approved, candidate.user, candidate) if candidate.user
    end

    def decline(candidate)
      return unless candidate.pending?
      candidate.destroy!
      NoticeMailer.notify(:candidate_declined, candidate.user, candidate) if candidate.user
    end
end
