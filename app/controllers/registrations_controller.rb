class RegistrationsController < ApplicationController
  include ChoosesPlace
  include PendingVote

  allow_unauthenticated_access
  before_action :skip_if_signed_in
  rate_limit to: 10, within: 1.hour, only: :create, with: :slow_down

  def new
    describe_page title: "Sign up", description: "Join the people of your area."
    render inertia: "SignUp", props: { pendingVote: pending_vote_props }
  end

  def create
    user = User.new(params.permit(:name, :email_address, :password, :voter_registration))
    saved = false
    # Nothing is kept, including a newly typed area, unless the whole form is valid.
    User.transaction do
      user.place = chosen_place
      saved = user.save
      raise ActiveRecord::Rollback unless saved
    end
    return redirect_with_errors(new_registration_path, user) unless saved

    start_new_session_for user
    VerificationMailer.deliver_to(user)
    if voted_idea = cast_pending_vote(user)
      redirect_to voted_idea, notice: t("flash.signed_up_with_vote")
    else
      redirect_to place_path(user.place), notice: t("flash.signed_up")
    end
  rescue ActiveRecord::RecordInvalid => error
    redirect_to new_registration_path, inertia: { errors: { place: error.record.errors.full_messages.first } }
  end

  private
    def skip_if_signed_in
      redirect_to ideas_path if current_user
    end
end
