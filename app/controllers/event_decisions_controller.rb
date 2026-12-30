class EventDecisionsController < ApplicationController
  def update
    event = Event.find(params[:event_id])
    require_manager_of(event.place)

    if event.pending? && %w[approve decline].include?(params[:decision])
      approved = params[:decision] == "approve"
      approved ? event.approved! : event.declined!
      NoticeMailer.notify(approved ? :event_approved : :event_declined, event.user, event)
    end
    redirect_back_or_to place_management_path(event.place), notice: t("flash.saved"), status: :see_other
  end
end
