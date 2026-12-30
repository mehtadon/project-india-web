require "test_helper"

class CandidatesTest < ActionDispatch::IntegrationTest
  include ActiveJob::TestHelper

  setup do
    ActionMailer::Base.deliveries.clear
    @area = create_area
    @coordinator = create_user(place: @area, coordinator: true)
    @resident = create_user(place: @area)
  end

  test "a candidate is public only after approval, and is told by email" do
    person = create_user(place: @area)
    log_in person
    post place_candidates_path(@area), params: { name: "Leela", party: "", statement: "Hello", status: "elected" }
    candidate = person.candidates.sole
    assert candidate.pending?
    assert_nil candidate.party

    delete session_path
    get candidate_path(candidate)
    assert_response :not_found
    get place_candidates_path(@area)
    assert_empty props["candidates"]

    log_in @coordinator
    perform_enqueued_jobs { patch candidate_decision_path(candidate), params: { decision: "approve" } }
    assert_equal [ person.email_address ], ActionMailer::Base.deliveries.last.to
    delete session_path
    get candidate_path(candidate)
    assert_response :success
    assert_no_match person.email_address, response.body
  end

  test "a declined application is deleted" do
    candidate = create_candidate(@area, status: "pending")
    log_in @coordinator
    perform_enqueued_jobs { patch candidate_decision_path(candidate), params: { decision: "decline" } }
    assert_not Candidate.exists?(candidate.id)
    assert_match "approved", ActionMailer::Base.deliveries.last.subject
  end

  test "nobody else can decide about candidates" do
    candidate = create_candidate(@area, status: "pending")
    [ candidate.user, @resident, create_user(place: create_area(name: "Hill Side"), coordinator: true) ].each do |user|
      log_in user
      patch candidate_decision_path(candidate), params: { decision: "approve" }
      assert_response :not_found
    end
    assert candidate.reload.pending?
  end

  test "people who look after an area can't stand, and candidates can't look after one" do
    log_in @coordinator
    post place_candidates_path(@area), params: { name: "Me" }
    assert_equal 0, Candidate.count
    candidate = create_candidate(@area)
    assert_not candidate.user.update(coordinator: true)
  end

  test "candidates are listed by name with the elected one first" do
    %w[Zoya Anil Mohan].each { |name| @area.candidates.create!(name: name, status: "approved") }
    get place_candidates_path(@area)
    assert_equal %w[Anil Mohan Zoya], props["candidates"].map { |candidate| candidate["name"] }
    Candidate.find_by!(name: "Zoya").elect!
    get place_candidates_path(@area)
    assert_equal %w[Zoya Anil Mohan], props["candidates"].map { |candidate| candidate["name"] }
  end

  test "electing someone makes the earlier one a past candidate" do
    first, second = create_candidate(@area), create_candidate(@area)
    first.elect!
    log_in @coordinator
    patch candidate_decision_path(second), params: { decision: "elect" }
    assert second.reload.elected?
    assert first.reload.past?
  end

  test "answers can change until election and are fixed after it" do
    items = create_manifesto(@area, titles: %w[One Two]).items.to_a
    candidate = create_candidate(@area)
    log_in candidate.user
    patch candidate_path(candidate), params: { statement: "Hi", answers: [ { item_id: items[0].id, stance: "no" } ] }
    patch candidate_path(candidate), params: { statement: "Hi", answers: [ { item_id: items[0].id, stance: "yes", note: "In May" } ] }
    assert_equal "yes", candidate.answers.sole.stance

    candidate.reload.elect!
    patch candidate_path(candidate), params: { answers: [ { item_id: items[0].id, stance: "no" }, { item_id: items[1].id, stance: "partly" } ] }
    assert_equal({ items[0].id => "yes", items[1].id => "partly" }, candidate.answers.reload.to_h { |answer| [ answer.manifesto_item_id, answer.stance ] })
  end

  test "candidates can't answer for others, for other areas or before approval" do
    item = create_manifesto(@area).items.first
    elsewhere = create_manifesto(create_area(name: "Hill Side")).items.first
    candidate = create_candidate(@area)
    log_in @resident
    patch candidate_path(candidate), params: { statement: "Hacked" }
    assert_response :not_found
    log_in candidate.user
    patch candidate_path(candidate), params: { answers: [ { item_id: elsewhere.id, stance: "yes" } ] }
    waiting = create_candidate(@area, status: "pending")
    log_in waiting.user
    patch candidate_path(waiting), params: { answers: [ { item_id: item.id, stance: "yes" } ] }
    assert_equal 0, CandidateAnswer.count
  end

  test "residents ask and only that candidate answers" do
    candidate = create_candidate(@area)
    log_in create_user(place: create_area(name: "Hill Side"))
    post candidate_questions_path(candidate), params: { body: "From outside?" }
    assert_equal 0, Question.count

    log_in @resident
    post candidate_questions_path(candidate), params: { body: "Will you meet us monthly?" }
    question = Question.sole
    log_in create_candidate(@area).user
    patch question_path(question), params: { answer: "Not mine" }
    assert_response :not_found
    log_in candidate.user
    patch question_path(question), params: { answer: "Yes" }
    get candidate_path(candidate)
    assert_equal "Yes", props["questions"].sole["answer"]
  end

  test "a coordinator can list and remove someone who hasn't joined, but not a joined candidate" do
    log_in @coordinator
    post place_listed_candidates_path(@area), params: { name: "Nisha", party: "Sample Party" }
    listed = Candidate.sole
    assert listed.approved?
    joined = create_candidate(@area)
    [ listed, joined ].each { |candidate| patch candidate_decision_path(candidate), params: { decision: "remove" } }
    assert_equal [ joined ], Candidate.all.to_a
  end

  test "coordinators moderate only their own area" do
    question = create_candidate(@area).questions.create!(user: @resident, body: "Rude")
    log_in @resident
    post reports_path, params: { type: "question", id: question.id }
    log_in create_user(place: @area)
    post reports_path, params: { type: "question", id: question.id }

    log_in create_user(place: create_area(name: "Hill Side"), coordinator: true)
    post moderations_path, params: { type: "question", id: question.id, decision: "hide" }
    assert_response :not_found

    log_in @coordinator
    get place_management_path(@area)
    assert_equal 2, props["reported"].sole["reports"]
    post moderations_path, params: { type: "question", id: question.id, decision: "hide" }
    get candidate_path(question.candidate)
    assert_empty props["questions"]
  end

  test "a hidden candidate disappears everywhere, answers included" do
    item = create_manifesto(@area).items.first
    candidate = create_candidate(@area)
    candidate.answer!(item, stance: "yes")
    candidate.hide!
    get candidate_path(candidate)
    assert_response :not_found
    get manifesto_item_path(item)
    assert_empty props["answers"]
    get place_manifesto_path(@area)
    assert_equal 0, props["manifesto"]["items"].sole["answers"]["yes"]
  end

  test "moving away ends looking after an area" do
    log_in @coordinator
    @coordinator.move_to!(create_area(name: "Hill Side"))
    get place_management_path(@area)
    assert_response :not_found
    assert_not @coordinator.reload.coordinator?
  end

  test "only admins choose who looks after an area" do
    log_in @coordinator
    post admin_coordinators_path, params: { email_address: @resident.email_address }
    assert_response :not_found
    log_in create_user(place: @area, admin: true)
    post admin_coordinators_path, params: { email_address: " #{@resident.email_address.upcase} " }
    assert @resident.reload.coordinator?
    get admin_root_path
    assert_equal 2, props["coordinators"].size
    delete admin_coordinator_path(@resident)
    assert_not @resident.reload.coordinator?
  end
end
