class VerificationsController < ApplicationController
  allow_unauthenticated_access only: :show
  rate_limit to: 5, within: 1.hour, only: :create, with: :slow_down

  def create
    VerificationMailer.deliver_to(current_user) unless current_user.verified?
    redirect_back_or_to ideas_path, notice: t("flash.verification_sent")
  end

  def show
    if user = User.find_by_token_for(:email_verification, params[:token])
      user.verify_email!
      redirect_to current_user == user ? place_path(user.place) : new_session_path, notice: t("flash.verified")
    else
      redirect_to root_path, alert: t("flash.verification_invalid")
    end
  end
end
