class ProgressUpdatesController < ApplicationController
  before_action :require_verified_user, only: :create
  rate_limit to: 20, within: 1.hour, only: :create, with: :slow_down

  def create
    item = ManifestoItem.find(params[:manifesto_item_id])
    return redirect_to(item, alert: t("flash.not_a_resident")) unless ProgressUpdate.allowed?(current_user, item.place)

    update = item.updates.new(params.permit(:body, :source_url, :help_wanted).merge(user: current_user))
    # Only people who look after the area can change the status everyone sees.
    update.progress = params[:progress].presence if current_user.manages?(item.place)
    update.save ? redirect_to(item, notice: t("flash.update_posted")) : redirect_with_errors(manifesto_item_path(item), update)
  end

  def destroy
    update = current_user.progress_updates.find(params[:id])
    update.destroy!
    redirect_to update.manifesto_item, notice: t("flash.post_deleted"), status: :see_other
  end
end
