class EventSignupsController < ApplicationController
  before_action :require_verified_user, only: :create
  before_action :set_event

  def create
    joined = @event.sign_up!(current_user)
    redirect_to @event, { (joined ? :notice : :alert) => t(joined ? "flash.event_joined" : "flash.event_full") }
  end

  def destroy
    @event.event_signups.find_by(user: current_user)&.destroy!
    redirect_to @event, notice: t("flash.event_left"), status: :see_other
  end

  private
    def set_event
      @event = Event.find(params[:event_id])
      raise ActiveRecord::RecordNotFound unless @event.visible_to?(current_user)
    end
end
