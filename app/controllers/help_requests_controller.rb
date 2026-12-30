class HelpRequestsController < ApplicationController
  allow_unauthenticated_access
  rate_limit to: 5, within: 1.hour, only: :create, with: :slow_down

  def new
    describe_page title: "Get help shifting your vote", description: "Tell us where you're stuck and we'll contact you."
    render inertia: "GetHelp", props: { topics: HelpRequest::TOPICS }
  end

  def create
    request = HelpRequest.new(params.permit(:name, :contact, :location, :topic, :message))
    request.consented_at = Time.current if ActiveModel::Type::Boolean.new.cast(params[:consent])
    if request.save
      redirect_to shift_your_vote_path, notice: t("flash.help_requested")
    else
      redirect_with_errors new_help_request_path, request
    end
  end
end
