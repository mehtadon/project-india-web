require "test_helper"

class AdminTest < ActionDispatch::IntegrationTest
  setup do
    @area = create_area
    @admin = create_user(place: @area, admin: true)
    @idea = create_idea(create_user(place: @area))
  end

  test "other people get a not found page" do
    log_in create_user(place: @area)
    get admin_root_path
    assert_response :not_found
    post admin_moderations_path, params: { type: "idea", id: @idea.id, decision: "hide" }
    assert_not @idea.reload.hidden?
  end

  test "a reported idea can be hidden and shown again" do
    log_in @admin
    2.times { post reports_path, params: { type: "idea", id: @idea.id } }
    get admin_root_path
    assert_equal 1, props["reported"].sole["reports"]

    post admin_moderations_path, params: { type: "idea", id: @idea.id, decision: "hide" }
    get idea_path(@idea)
    assert_response :not_found

    post admin_moderations_path, params: { type: "idea", id: @idea.id, decision: "restore" }
    get idea_path(@idea)
    assert_response :success
    assert_equal 0, Report.count
  end

  test "new areas can be renamed and approved, or merged" do
    first = create_area(name: "Wrd 9", status: "pending")
    second = create_area(name: "Lakeview", status: "pending")
    log_in @admin
    patch admin_place_path(first), params: { name: "Ward 9" }
    assert first.reload.approved?
    assert_equal "Ward 9", first.name
    post merge_admin_place_path(second), params: { target_id: @area.id }
    assert_not Place.exists?(second.id)
  end

  test "help requests can be followed up" do
    request = HelpRequest.create!(name: "Meena", contact: "meena@example.com", location: "Pune", topic: "other", consented_at: Time.current)
    log_in @admin
    patch admin_help_request_path(request), params: { status: "contacted" }
    assert request.reload.status_contacted?
    get admin_root_path
    assert_equal "Admin", component
  end
end
