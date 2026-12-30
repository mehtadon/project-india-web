class PasswordsController < ApplicationController
  allow_unauthenticated_access
  before_action :set_user_by_token, only: %i[edit update]
  rate_limit to: 5, within: 10.minutes, only: :create, with: :slow_down

  def new
    describe_page title: "Reset your password"
    render inertia: "Passwords/New"
  end

  # Says the same thing whether or not the account exists.
  def create
    user = User.find_by(email_address: params[:email_address].to_s)
    PasswordsMailer.reset(user).deliver_later if user
    redirect_to new_session_path, notice: t("flash.reset_sent")
  end

  def edit
    describe_page title: "Choose a new password"
    render inertia: "Passwords/Edit", props: { token: params[:token] }
  end

  def update
    if params[:password].present? && @user.update(password: params[:password])
      @user.sessions.destroy_all
      redirect_to new_session_path, notice: t("flash.reset_done")
    else
      @user.errors.add(:password, :blank) if @user.errors.empty?
      redirect_with_errors edit_password_path(params[:token]), @user
    end
  end

  private
    def set_user_by_token
      @user = User.find_by_password_reset_token!(params[:token])
    rescue ActiveSupport::MessageVerifier::InvalidSignature
      redirect_to new_password_path, alert: t("flash.reset_invalid")
    end
end
