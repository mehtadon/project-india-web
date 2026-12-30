class AccountsController < ApplicationController
  include ChoosesPlace

  rate_limit to: 20, within: 1.hour, only: :update, with: :slow_down

  def show
    describe_page title: "Your account"
    render inertia: "Account", props: {
      email: current_user.email_address,
      workingOn: current_user.ideas_worked_on.includes(:user, place: { parent: :parent }).order(updated_at: :desc).map { |idea| idea_props(idea) }
    }
  end

  def update
    if params[:state_id].present?
      place = chosen_place
      return redirect_to(account_path, inertia: { errors: { place: missing_place } }) unless place
      current_user.move_to!(place, voter_registration: params[:voter_registration].presence)
    else
      return redirect_with_errors(account_path, current_user) unless current_user.update(params.permit(:name, :voter_registration))
    end
    redirect_to account_path, notice: t("flash.account_updated")
  rescue ActiveRecord::RecordInvalid => error
    redirect_to account_path, inertia: { errors: { place: error.record.errors.full_messages.first } }
  end

  def destroy
    unless current_user.authenticate(params[:password].to_s)
      return redirect_to account_path, inertia: { errors: { password: "Password #{t("flash.wrong_password")}" } }
    end

    current_user.destroy!
    cookies.delete(:session_id)
    redirect_to root_path, notice: t("flash.account_deleted"), status: :see_other
  end

  private
    def missing_place
      User.new.tap(&:validate).errors.full_messages_for(:place).first
    end
end
