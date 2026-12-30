# Small builders used by the tests in place of fixtures.
module SampleData
  PASSWORD = "correct horse"

  def create_area(name: "Lake View", city: "Sample City", status: "approved")
    state = Place.find_or_create_by!(name: "Karnataka", parent: nil) { |p| p.assign_attributes(kind: "state", status: "approved") }
    parent = Place.find_or_create_by!(name: city, parent: state) { |p| p.assign_attributes(kind: "city", status: "approved") }
    parent.children.create!(name: name, kind: "area", status: status)
  end

  def create_user(place:, email: "user#{SecureRandom.hex(4)}@example.com", level: :email, **attributes)
    User.create!(name: "Asha", email_address: email, password: PASSWORD, place: place, verification_level: level, **attributes)
  end

  def create_idea(user, **attributes)
    user.ideas.create!(place: user.place, title: "Fix the drains", topic: "water", concern: "The road floods.", **attributes)
  end

  # Publishes a manifesto of supported ideas by one resident.
  def create_manifesto(place, titles: [ "Fix the drains" ])
    resident = create_user(place: place)
    ideas = titles.map { |title| create_idea(resident, title: title).tap { |idea| idea.supports.create!(user: resident) } }
    Manifesto.publish!(place: place, user: nil, idea_ids: ideas.map(&:id))
  end

  def create_candidate(place, user: create_user(place: place), status: "approved", **attributes)
    place.candidates.create!(name: "Leela", user: user, status: status, **attributes)
  end

  def create_event(user, status: "approved", **attributes)
    user.events.create!(place: user.place, title: "Clean the park", description: "Bring gloves.", organiser: "Residents", location: "Gate 1",
      starts_at: 2.days.from_now, ends_at: 2.days.from_now + 2.hours, status: status, **attributes)
  end

  def log_in(user)
    post session_path, params: { email_address: user.email_address, password: PASSWORD }
    assert_response :redirect
  end

  # The props the React page received.
  def props
    page = Nokogiri::HTML(response.body).at_css("script[data-page]")
    JSON.parse(page.text).fetch("props")
  end

  def component
    JSON.parse(Nokogiri::HTML(response.body).at_css("script[data-page]").text).fetch("component")
  end
end
