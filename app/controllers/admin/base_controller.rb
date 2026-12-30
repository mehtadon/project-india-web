class Admin::BaseController < ApplicationController
  before_action :require_admin

  private
    # Everyone else sees an ordinary "not found" page.
    def require_admin
      raise ActiveRecord::RecordNotFound unless current_user.admin?
    end
end
