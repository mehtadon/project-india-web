class Admin::CoordinatorsController < Admin::BaseController
  def create
    user = User.find_by(email_address: params[:email_address].to_s.strip.downcase)
    return redirect_to(admin_root_path, alert: t("flash.no_such_account")) unless user

    if user.update(coordinator: true)
      redirect_to admin_root_path, notice: t("flash.coordinator_added")
    else
      redirect_to admin_root_path, alert: user.errors.full_messages.to_sentence
    end
  end

  def destroy
    User.find(params[:id]).update!(coordinator: false)
    redirect_to admin_root_path, notice: t("flash.coordinator_removed"), status: :see_other
  end
end
