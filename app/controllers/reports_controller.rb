class ReportsController < ApplicationController
  REPORTABLE = { "idea" => Idea, "comment" => Comment }.freeze

  before_action :require_verified_user
  rate_limit to: 20, within: 1.hour, with: :slow_down

  def create
    reportable = REPORTABLE.fetch(params[:type]) { raise ActiveRecord::RecordNotFound }.visible.find(params[:id])
    current_user.reports.create_or_find_by!(reportable: reportable)
    redirect_back_or_to ideas_path, notice: t("flash.reported")
  end
end
