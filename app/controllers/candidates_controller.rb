class CandidatesController < ApplicationController
  allow_unauthenticated_access only: %i[index show]
  before_action :require_verified_user, except: %i[index show]
  rate_limit to: 10, within: 1.hour, only: :create, with: :slow_down

  def index
    place = find_visible_place(params[:place_id])
    describe_page title: "Candidates in #{place.full_name}", description: "Who is asking for your vote in #{place.name}, and what they say about its manifesto."
    render inertia: "Candidates/Index", props: {
      place: place_props(place), candidates: place.candidates.listed.map { |candidate| candidate_props(candidate) },
      mine: current_user && place.candidates.where.not(status: "past").find_by(user: current_user)&.id
    }
  end

  def show
    candidate = Candidate.find(params[:id])
    raise ActiveRecord::RecordNotFound unless candidate.visible_to?(current_user)

    questions, pages = paginate(candidate.questions.visible.includes(:user).order(created_at: :desc))
    describe_page title: candidate.name, description: "#{candidate.name}, #{candidate.place.full_name}"
    render inertia: "Candidates/Show", props: {
      candidate: candidate_props(candidate).merge(statement: candidate.statement, place: place_props(candidate.place)),
      demands: demands(candidate), questions: questions.map { |question| question_props(question) }, pages: pages,
      canAsk: current_user.present? && candidate.active? && candidate.user_id.present? && current_user.place_id == candidate.place_id && candidate.user_id != current_user.id
    }
  end

  def new
    place = find_visible_place(params[:place_id])
    describe_page title: "Stand in #{place.name}"
    render inertia: "Candidates/New", props: { place: place_props(place), name: current_user.name }
  end

  def create
    place = find_visible_place(params[:place_id])
    candidate = place.candidates.new(params.permit(:name, :party, :statement).merge(user: current_user))
    candidate.save ? redirect_to(candidate, notice: t("flash.candidate_applied")) : redirect_with_errors(new_place_candidate_path(place), candidate)
  end

  def edit
    candidate = own_candidate
    describe_page title: "Your page"
    render inertia: "Candidates/Edit", props: {
      candidate: candidate_props(candidate).merge(statement: candidate.statement, place: place_props(candidate.place)),
      demands: demands(candidate), stances: CandidateAnswer::STANCES
    }
  end

  def update
    candidate = own_candidate
    items = candidate.place.current_manifesto&.items.to_a.index_by(&:id)
    Candidate.transaction do
      candidate.update!(statement: params[:statement])
      params.permit(answers: %i[item_id stance note]).fetch(:answers, []).each do |answer|
        item = items[answer[:item_id].to_i]
        candidate.answer!(item, stance: answer[:stance], note: answer[:note]) if item && candidate.active?
      end
    end
    redirect_to candidate, notice: t(candidate.active? ? "flash.answers_saved" : "flash.candidate_updated")
  rescue ActiveRecord::RecordInvalid => error
    redirect_with_errors edit_candidate_path(candidate), error.record
  end

  private
    def own_candidate
      current_user.candidates.where.not(status: "past").find(params[:id])
    end

    # Each point of the latest manifesto with this candidate's answer, if there is one.
    def demands(candidate)
      answers = candidate.answers.index_by(&:manifesto_item_id)
      candidate.place.current_manifesto&.items.to_a.map { |item| item_props(item).merge(answer: answer_props(answers[item.id])) }
    end

    def question_props(question)
      {
        id: question.id, body: question.body, author: question.user.name, createdAt: question.created_at.iso8601,
        answer: question.answer, answeredAt: question.answered_at&.iso8601, mine: question.user_id == Current.user&.id
      }
    end
end
