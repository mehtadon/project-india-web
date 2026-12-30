# Admins can hide any post, coordinators the ones in their own area.
class ModerationsController < ApplicationController
  # "restore" also clears the reports, so it doubles as "this is fine".
  def create
    record = ReportsController::REPORTABLE.fetch(params[:type]) { raise ActiveRecord::RecordNotFound }.find(params[:id])
    require_manager_of(record.place)
    params[:decision] == "hide" ? record.hide! : record.restore!
    redirect_back_or_to place_management_path(record.place), notice: t("flash.saved")
  end
end
