require "test_helper"

class EventsTest < ActionDispatch::IntegrationTest
  include ActiveJob::TestHelper

  setup do
    ActionMailer::Base.deliveries.clear
    @area = create_area
    @organiser = create_user(place: @area)
    @coordinator = create_user(place: @area, coordinator: true)
  end

  test "an event is listed once it's approved" do
    log_in @organiser
    starts = 3.days.from_now.in_time_zone("Asia/Kolkata").change(hour: 7)
    post events_path, params: { title: "Clean the lake", description: "Gloves", organiser: "Us", location: "Gate", status: "approved",
      starts_at: starts.strftime("%Y-%m-%dT%H:%M"), ends_at: (starts + 2.hours).strftime("%Y-%m-%dT%H:%M"), capacity: "" }
    event = Event.sole
    assert event.pending?
    assert_equal starts, event.starts_at
    get events_path
    assert_empty props["events"]

    log_in @coordinator
    perform_enqueued_jobs { patch event_decision_path(event), params: { decision: "approve" } }
    assert_equal [ @organiser.email_address ], ActionMailer::Base.deliveries.last.to
    delete session_path
    [ events_path, place_events_path(@area) ].each do |path|
      get path
      assert_equal [ "Clean the lake" ], props["events"].map { |listed| listed["title"] }
    end
  end

  test "times must make sense" do
    log_in @organiser
    details = { title: "T", description: "D", organiser: "O", location: "L" }
    post events_path, params: details.merge(starts_at: 1.day.ago.iso8601, ends_at: 1.day.from_now.iso8601)
    post events_path, params: details.merge(starts_at: 2.days.from_now.iso8601, ends_at: 1.day.from_now.iso8601)
    post events_path, params: details
    assert_equal 0, Event.count
    follow_redirect!
    assert_match "Start time", props["errors"]["starts_at"]
  end

  test "an event can only help with its own area's manifesto" do
    item = create_manifesto(create_area(name: "Hill Side")).items.first
    assert_raises(ActiveRecord::RecordInvalid) { create_event(@organiser, manifesto_item: item) }
  end

  test "volunteers sign up until the places are taken" do
    event = create_event(@organiser, capacity: 1)
    first, second = create_user(place: @area), create_user(place: create_area(name: "Hill Side"))
    log_in first
    2.times { post event_signup_path(event) }
    log_in second
    post event_signup_path(event)
    assert_equal [ first ], event.volunteers.to_a
    assert_equal 1, event.reload.event_signups_count

    log_in first
    delete event_signup_path(event)
    log_in second
    post event_signup_path(event)
    assert_equal [ second ], event.reload.volunteers.to_a
  end

  test "only the organiser and coordinator see volunteers' names" do
    event = create_event(@organiser)
    event.sign_up!(create_user(place: @area))
    [ [ create_user(place: @area), nil ], [ @organiser, [ "Asha" ] ], [ @coordinator, [ "Asha" ] ] ].each do |user, names|
      log_in user
      get event_path(event)
      names ? assert_equal(names, props["volunteers"]) : assert_nil(props["volunteers"])
    end
  end

  test "cancelling tells the volunteers, and others can't cancel" do
    event = create_event(@organiser)
    volunteer = create_user(place: @area)
    event.sign_up!(volunteer)
    log_in volunteer
    post event_cancellation_path(event)
    assert_response :not_found
    log_in @organiser
    perform_enqueued_jobs { 2.times { post event_cancellation_path(event) } }
    assert event.reload.cancelled?
    assert_equal [ [ volunteer.email_address ] ], ActionMailer::Base.deliveries.map(&:to)
    get events_path
    assert_empty props["events"]
  end

  test "deleting an account cancels its events and removes everything it posted" do
    candidate_user = create_user(place: @area)
    candidate = create_candidate(@area, user: candidate_user)
    candidate.answer!(create_manifesto(@area).items.first, stance: "yes")
    candidate.questions.create!(user: @organiser, body: "When?")
    event = create_event(candidate_user)
    volunteer = create_user(place: @area)
    event.sign_up!(volunteer)
    log_in candidate_user
    perform_enqueued_jobs { delete account_path, params: { password: SampleData::PASSWORD } }
    assert_not User.exists?(candidate_user.id)
    assert_equal [ 0, 0, 0, 0, 0 ], [ Candidate, CandidateAnswer, Question, Event, EventSignup ].map(&:count)
    assert_equal [ volunteer.email_address ], ActionMailer::Base.deliveries.last.to
  end

  test "my area goes to the right place" do
    get my_area_path(section: "manifesto")
    assert_redirected_to ideas_path
    log_in @organiser
    get my_area_path(section: "candidates")
    assert_redirected_to place_candidates_path(@area)
  end

  test "merging areas moves manifestos, candidates and events" do
    duplicate = create_area(name: "Lakeview", status: "pending")
    create_manifesto(duplicate)
    create_candidate(duplicate)
    create_event(create_user(place: duplicate))
    duplicate.merge_into!(@area)
    assert_equal [ 1, 1, 1 ], [ @area.manifestos, @area.candidates, @area.events ].map(&:count)
  end
end
