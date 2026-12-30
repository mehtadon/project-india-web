class Admin::HelpRequestsController < Admin::BaseController
  before_action :set_help_request

  def update
    @help_request.update!(status: params.expect(:status)) if HelpRequest.statuses.key?(params[:status])
    redirect_to admin_root_path, notice: t("flash.saved")
  end

  def destroy
    @help_request.destroy!
    redirect_to admin_root_path, notice: t("flash.saved"), status: :see_other
  end

  private
    def set_help_request
      @help_request = HelpRequest.find(params[:id])
    end
end
