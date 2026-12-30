class CommentsController < ApplicationController
  before_action :require_verified_user, only: :create
  rate_limit to: 30, within: 1.hour, only: :create, with: :slow_down

  def create
    idea = Idea.find(params[:idea_id])
    raise ActiveRecord::RecordNotFound unless idea.visible_to?(current_user)

    comment = idea.comments.new(user: current_user, body: params[:body])
    comment.save ? redirect_to(idea) : redirect_with_errors(idea_path(idea), comment)
  end

  def destroy
    comment = current_user.comments.find(params[:id])
    comment.destroy!
    redirect_to comment.idea, notice: t("flash.comment_deleted"), status: :see_other
  end
end
