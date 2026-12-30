require "test_helper"

class AccountsTest < ActionDispatch::IntegrationTest
  include ActionMailer::TestHelper

  setup { @area = create_area }

  def sign_up(**overrides)
    post registration_path, params: {
      name: "Ravi", email_address: "ravi@example.com", password: "a long password",
      state_id: @area.parent.parent_id, city_id: @area.parent_id, area_id: @area.id
    }.merge(overrides)
  end

  test "signing up, verifying by email and posting" do
    perform_enqueued_jobs { sign_up }
    user = User.find_by!(email_address: "ravi@example.com")
    assert_redirected_to place_path(@area)
    assert_not user.verified?

    get new_idea_path
    assert_response :redirect

    link = ActionMailer::Base.deliveries.last.text_part.body.to_s[%r{/verifications/\S+}]
    get link
    assert user.reload.verified?
    get new_idea_path
    assert_response :success
  end

  test "while email is off, signing up still works but no email is sent" do
    ENV["FEATURE_EMAIL"] = "off"
    assert_no_emails { perform_enqueued_jobs { sign_up } }
    assert_redirected_to place_path(@area)
    assert_not User.find_by!(email_address: "ravi@example.com").verified?
  ensure
    ENV.delete("FEATURE_EMAIL")
  end

  test "a new city and area are added for review" do
    sign_up(city_id: "", city_name: "New Town", area_id: "", area_name: "Ward 9")
    place = User.find_by!(email_address: "ravi@example.com").place
    assert_equal "Ward 9, New Town, Karnataka", place.full_name
    assert place.pending?
  end

  test "a failed sign-up leaves no account and no new area" do
    assert_no_difference [ "User.count", "Place.count" ] do
      sign_up(password: "short", city_id: "", city_name: "New Town", area_id: "", area_name: "Ward 9")
    end
    follow_redirect!
    assert_match "too short", props.dig("errors", "password")
  end

  test "an area can't be typed in a city that lists its areas" do
    assert_no_difference [ "User.count", "Place.count" ] do
      sign_up(area_id: "", area_name: "Somewhere Else")
    end
    follow_redirect!
    assert_equal "Area must be chosen or added", props.dig("errors", "place")
  end

  test "an area can be typed in a listed city that has none yet" do
    city = @area.parent.parent.children.create!(name: "Quiet Town", kind: "city", status: "approved")
    sign_up(city_id: city.id, area_id: "", area_name: "Old Market")
    place = User.find_by!(email_address: "ravi@example.com").place
    assert_equal "Old Market, Quiet Town, Karnataka", place.full_name
    assert place.pending?
  end

  test "an area is needed" do
    sign_up(area_id: "")
    follow_redirect!
    assert_equal "Area must be chosen or added", props.dig("errors", "place")
  end

  test "a wrong password does not sign in" do
    user = create_user(place: @area)
    post session_path, params: { email_address: user.email_address, password: "nope" }
    get account_path
    assert_redirected_to new_session_path
  end

  test "resetting a password signs out everywhere" do
    user = create_user(place: @area)
    log_in user
    patch password_path(user.password_reset_token), params: { password: "brand new one" }
    assert_empty user.sessions.reload
    assert user.reload.authenticate("brand new one")
  end

  test "moving withdraws votes in the old area" do
    user = create_user(place: @area)
    idea = create_idea(create_user(place: @area))
    idea.vote!(user, 1)
    elsewhere = create_area(name: "Hill Side")

    log_in user
    patch account_path, params: { state_id: elsewhere.parent.parent_id, city_id: elsewhere.parent_id, area_id: elsewhere.id }
    assert_equal elsewhere, user.reload.place
    assert_equal 0, idea.reload.supports_count
  end

  test "deleting an account needs the password and removes everything" do
    user = create_user(place: @area)
    create_idea(user)
    log_in user

    delete account_path, params: { password: "nope" }
    assert User.exists?(user.id)

    delete account_path, params: { password: SampleData::PASSWORD }
    assert_not User.exists?(user.id)
    assert_equal 0, Idea.count
  end
end
