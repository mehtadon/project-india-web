require "test_helper"

class PagesTest < ActionDispatch::IntegrationTest
  HELP = { name: "Meena", contact: "98765 43210", location: "Pune, Kothrud", topic: "address_proof", consent: true }.freeze

  test "public pages open without an account" do
    %w[/ /shift-your-vote /get-help /privacy /thoughts /ideas /sign-up /sign-in /passwords/new].each do |path|
      get path
      assert_response :success, path
    end
  end

  test "thoughts open, have link previews, and old blog links still work" do
    get "/blog/why-ward-level"
    assert_redirected_to "/thoughts/why-ward-level"
    follow_redirect!
    assert_select "meta[property='og:title'][content*='Why Ward-Level Democracy Matters']"
    get "/thoughts/missing"
    assert_response :not_found
  end

  test "asking for help" do
    post help_request_path, params: HELP
    assert_redirected_to shift_your_vote_path
    assert HelpRequest.sole.status_open?
  end

  test "help needs consent and refuses identity numbers" do
    assert_no_difference "HelpRequest.count" do
      post help_request_path, params: HELP.merge(consent: false)
      post help_request_path, params: HELP.merge(message: "My Aadhaar is 1234 5678 9012")
      post help_request_path, params: HELP.merge(message: "Voter ID ABC1234567")
    end
    follow_redirect!
    assert_match "Aadhaar", props.dig("errors", "message")
  end

  test "places can be listed and searched" do
    area = create_area
    create_area(name: "Lake Pending", status: "pending")
    get options_places_path(parent_id: area.parent_id)
    assert_equal [ "Lake View" ], response.parsed_body.pluck("name")
    get places_path(q: "lake")
    assert_equal [ "Lake View" ], response.parsed_body.pluck("name")
  end

  test "numbered wards are listed in number order" do
    area = create_area(name: "Ward 10")
    [ "Ward 2", "Ward 1", "Anand Nagar" ].each { |name| create_area(name: name) }
    get options_places_path(parent_id: area.parent_id)
    assert_equal [ "Anand Nagar", "Ward 1", "Ward 2", "Ward 10" ], response.parsed_body.pluck("name")
  end
end
