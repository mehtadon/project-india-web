class IdeasController < ApplicationController
  include IdeaStory

  allow_unauthenticated_access only: %i[index show]
  before_action :require_verified_user, only: %i[new create]
  rate_limit to: 10, within: 1.hour, only: :create, with: :slow_down

  def index
    ideas, pages = paginate(Idea.visible.joins(:place).merge(Place.approved).order(created_at: :desc)
      .includes(:user, place: { parent: :parent }))
    describe_page title: "Ideas", description: "What people want for the places where they live."
    render inertia: "Ideas/Index", props: { ideas: ideas.map { |idea| idea_props(idea) }, pages: pages }
  end

  def show
    idea = Idea.includes(:user, place: { parent: :parent }).find(params[:id])
    raise ActiveRecord::RecordNotFound unless idea.visible_to?(current_user)

    comments, pages = paginate(idea.comments.visible.includes(:user).order(:created_at), size: 50)
    describe_page title: idea.title, description: idea.concern.truncate(160)
    render inertia: "Ideas/Show", props: {
      idea: idea_props(idea), comments: comments.map { |comment| comment_props(comment) }, pages: pages,
      vote: (idea.votes.find_by(user: current_user)&.value if current_user), localVotersCount: local_voters_count(idea),
      photo: photo_path(idea.files.details.photo.find_by(idea_step: nil)), steps: public_steps(idea),
      peopleWorking: idea.people_working.order(:name).pluck(:name), canWork: current_user&.works_on?(idea) || false
    }
  end

  def new
    render inertia: "Ideas/New", props: { topics: Idea::TOPICS }
  end

  # An idea always belongs to the area its author lives in.
  def create
    idea = current_user.ideas.new(params.permit(:title, :topic, :concern, :solution))
    idea.place = current_user.place
    idea.files.build(kind: "photo", upload: params[:photo]) if params[:photo].respond_to?(:read)
    if idea.save
      redirect_to idea, notice: t("flash.idea_posted")
    else
      redirect_with_errors new_idea_path, idea
    end
  end

  def destroy
    idea = current_user.ideas.find(params[:id])
    return redirect_to(idea, alert: t("flash.idea_in_progress"), status: :see_other) if idea.steps.exists?

    idea.destroy!
    redirect_to place_path(idea.place), notice: t("flash.idea_deleted"), status: :see_other
  end
  private
    def local_voters_count(idea)
      idea.local_voters_count if idea.supports_count >= SMALL_GROUP
    end
end
