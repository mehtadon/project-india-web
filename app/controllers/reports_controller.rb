class ReportsController < ApplicationController
  REPORTABLE = [ Idea, Comment, Candidate, Question, ProgressUpdate, Event ].index_by { |model| model.model_name.element }.freeze

  before_action :require_verified_user
  rate_limit to: 20, within: 1.hour, with: :slow_down

  def create
    reportable = REPORTABLE.fetch(params[:type]) { raise ActiveRecord::RecordNotFound }.visible.find(params[:id])
    raise ActiveRecord::RecordNotFound unless reportable.place.visible_to?(current_user)


    # Not create_or_find_by!, because the lock it takes isn't supported by TiDB.
    current_user.reports.create!(reportable: reportable) unless current_user.reports.exists?(reportable: reportable)
    redirect_back_or_to ideas_path, notice: t("flash.reported")
  rescue ActiveRecord::RecordNotUnique
    redirect_back_or_to ideas_path, notice: t("flash.reported")
  end
end
