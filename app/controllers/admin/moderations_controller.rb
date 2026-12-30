class Admin::ModerationsController < Admin::BaseController
  # "restore" also clears the reports, so it doubles as "this is fine".
  def create
    record = ReportsController::REPORTABLE.fetch(params[:type]) { raise ActiveRecord::RecordNotFound }.find(params[:id])
    params[:decision] == "hide" ? record.hide! : record.restore!
    redirect_to admin_root_path, notice: t("flash.saved")
  end
end
