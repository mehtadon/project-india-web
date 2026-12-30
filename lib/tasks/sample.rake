namespace :sample do
  # Moves the sample ideas through their phases. Skipped once it's done.
  def add_sample_story(area)
    return if IdeaStep.joins(:idea).exists?(ideas: { place_id: area.id })

    coordinator = User.find_by!(email_address: "coordinator@sample.test")
    helper = User.find_by!(email_address: "resident2@sample.test")
    drains = area.ideas.find_by!(title: "Fix the drains before relaying the road")
    lights = area.ideas.find_by!(title: "Street lights on Lake Lane")
    letter = "%PDF-1.1\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n" \
      "3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 300 200]>>endobj\ntrailer<</Root 1 0 R>>\n%%EOF"

    ActiveRecord::Base.transaction do
      area.users.order(:id).each_with_index { |user, i| user.update!(voter_registration: %w[here here not_yet unsure][i % 4]) }
      drains.vote!(User.find_by!(email_address: "resident6@sample.test"), -1)

      drains.collaborators.create!(user: helper)
      drains.steps.create!(user: helper, phase: "taken_up", happened_on: 40.days.ago, office: "Ward office, storm water drains")
      filed = drains.steps.new(user: helper, phase: "filed", happened_on: 33.days.ago, office: "Ward office, storm water drains", reference_number: "SAMPLE/2026/114",
        story: "The first office sent us to a second one, because drains and roads are looked after separately. We took two copies of the letter and got ours stamped. It took one morning.")
      filed.files.build(idea: drains, kind: "letter", upload: StringIO.new(letter))
      filed.save!
      drains.steps.create!(user: helper, phase: "in_progress", happened_on: 12.days.ago,
        story: "The engineer walked the road with us and agreed to clean the drains first. It helped that we had marked every blocked drain on a map.")
      lights.steps.create!(user: coordinator, phase: "stuck", happened_on: 5.days.ago, story: "Two departments each say the lane belongs to the other. We've asked both for a written reply.")
    end
  end

  desc "Add made-up people, ideas, a manifesto, candidates and events to explore on your own computer"
  task load: :environment do
    abort "Sample data is only for development." unless Rails.env.development?

    password = "sample-password"
    state = Place.find_by!(name: "Karnataka", parent: nil)
    city = Place.find_or_create_by!(name: "Sample City", parent: state) { |place| place.assign_attributes(kind: "city", status: "approved") }
    area = Place.find_or_create_by!(name: "Garden Ward", parent: city) { |place| place.assign_attributes(kind: "area", status: "approved") }
    if area.manifestos.exists?
      add_sample_story(area)
      abort "The sample data is already there: /places/#{area.id}"
    end

    person = lambda do |name, login, **more|
      User.create!(name: name, email_address: "#{login}@sample.test", password: password, place: area, verification_level: :email, **more)
    end

    ActiveRecord::Base.transaction do
      person.call("Admin", "admin", admin: true)
      coordinator = person.call("Kavya", "coordinator", coordinator: true)
      residents = %w[Anil Bina Chetan Divya Farah Gopal].each.with_index(1).map { |name, i| person.call(name, "resident#{i}") }

      ideas = [
        [ "Fix the drains before relaying the road", "water", "Main Road floods every monsoon and the new surface breaks within weeks.", "Clean and connect the drains first, then relay the road." ],
        [ "Collect dry waste twice a week", "waste", "Dry waste piles up near the bus stop.", "Add a second pickup day and publish the timings." ],
        [ "Street lights on Lake Lane", "safety", "The lane is dark after 7 pm and people avoid it.", nil ],
        [ "Benches and shade in the park", "parks", "Older people have nowhere to sit.", "Six benches and ten trees along the path." ]
      ].each_with_index.map do |(title, topic, concern, solution), i|
        idea = residents[i].ideas.create!(place: area, title: title, topic: topic, concern: concern, solution: solution)
        residents.first(6 - i).each { |resident| idea.vote!(resident, 1) }
        idea
      end
      ideas.first.comments.create!(user: residents[4], body: "The drain near the school is the worst one. We could start there.")

      manifesto = Manifesto.publish!(place: area, user: coordinator, idea_ids: ideas.map(&:id))
      drains, waste, lights = manifesto.items.first(3)

      first = area.candidates.create!(name: "Leela", party: "Sample Party A", user: person.call("Leela", "candidate1"), status: "approved", statement: "I've lived here for 20 years.")
      second = area.candidates.create!(name: "Mohan", user: person.call("Mohan", "candidate2"), status: "approved", statement: "I ran the residents' group for five years.")
      area.candidates.create!(name: "Nisha", party: "Sample Party B", status: "approved")
      area.candidates.create!(name: "Omar", party: "Sample Party C", user: person.call("Omar", "candidate3"), statement: "I want to work on schools.")
      first.answer!(drains, stance: "yes", note: "In the first six months. Residents can help by mapping the blocked drains.")
      first.answer!(waste, stance: "partly", note: "Twice a week on the main roads first.")
      second.answer!(drains, stance: "yes", note: "Within a year, starting near the school.")
      second.answer!(lights, stance: "no", note: "The lane belongs to the lake authority, so I can't promise it.")
      first.questions.create!(user: residents[1], body: "How will we know the drain work has started?", answer: "I'll post the work order here.", answered_at: Time.current)
      second.questions.create!(user: residents[2], body: "Will you hold monthly meetings?")

      drains.updates.create!(user: residents[0], body: "Two residents mapped the blocked drains on Main Road. We need five more people for the side streets.", help_wanted: true)
      drains.updates.create!(user: coordinator, body: "The ward office has accepted the drain map.", progress: "in_progress")

      day = 10.days.from_now.change(hour: 7)
      walk = area.events.create!(user: residents[0], title: "Map the blocked drains", description: "We walk the side streets in pairs and mark every blocked drain. Bring water and a cap.",
        organiser: "Garden Ward residents", location: "Park main gate", starts_at: day, ends_at: day + 2.hours, capacity: 20, manifesto_item: drains, status: "approved")
      residents[1..3].each { |resident| walk.sign_up!(resident) }
      area.events.create!(user: residents[3], title: "Plant ten trees", description: "Saplings and tools are provided.", organiser: "Divya",
        location: "Park, lake side", starts_at: day + 7.days, ends_at: day + 7.days + 3.hours)
    end

    add_sample_story(area)
    puts "Added. Open /places/#{area.id}"
    puts "Sign in as admin, coordinator, resident1 to resident6, or candidate1 to candidate3 @sample.test. The password is in lib/tasks/sample.rake."
  end
end
