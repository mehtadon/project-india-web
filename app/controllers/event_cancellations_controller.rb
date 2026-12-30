class EventCancellationsController < ApplicationController
  def create
    event = Event.find(params[:event_id])
    raise ActiveRecord::RecordNotFound unless event.user_id == current_user.id || current_user.manages?(event.place)

    event.cancel!
    redirect_to event, notice: t("flash.event_cancelled")
  end
end
