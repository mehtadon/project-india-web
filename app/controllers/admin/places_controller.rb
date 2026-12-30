class Admin::PlacesController < Admin::BaseController
  before_action :set_place

  def update
    Place.transaction do
      @place.update!(name: params[:name]) if params[:name].present?
      @place.approve!
    end
    redirect_to admin_root_path, notice: t("flash.saved")
  rescue ActiveRecord::RecordInvalid => error
    redirect_to admin_root_path, alert: error.record.errors.full_messages.to_sentence
  end

  def merge
    @place.merge_into!(Place.where(parent_id: @place.parent_id).find(params[:target_id]))
    redirect_to admin_root_path, notice: t("flash.saved")
  end

  private
    def set_place
      @place = Place.pending.find(params[:id])
    end
end
