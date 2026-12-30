require "test_helper"

class IdeaPhasesTest < ActionDispatch::IntegrationTest
  PNG = "\x89PNG\r\n\x1A\n\x00\x00\x00\rIHDR".b.freeze

  setup do
    @area = create_area
    @author = create_user(place: @area)
    @idea = create_idea(@author)
    @helper = create_user(place: @area)
    @coordinator = create_user(place: @area, coordinator: true)
  end

  test "a coordinator adds someone, who then moves only that idea" do
    other = create_idea(@author, title: "Street lights")
    log_in @coordinator
    post idea_collaborators_path(@idea), params: { email_address: @helper.email_address }

    log_in @helper
    move @idea, phase: "taken_up", office: "Ward office"
    assert @idea.reload.phase_taken_up?
    move other, phase: "taken_up"
    assert_response :not_found
    get idea_work_path(other)
    assert_response :not_found
    post idea_collaborators_path(@idea), params: { email_address: @author.email_address }
    assert_response :not_found

    get idea_path(@idea)
    assert_equal [ "taken_up", "Ward office", @helper.name ], props["steps"].first.values_at("phase", "office", "author")
    get account_path
    assert_equal [ @idea.id ], props["workingOn"].pluck("id")
  end

  test "residents, authors and coordinators of other areas can't move an idea" do
    elsewhere = create_user(place: create_area(name: "Hill Side"), coordinator: true)
    [ @author, @helper, elsewhere ].each do |user|
      log_in user
      move @idea, phase: "done"
      assert_response :not_found
    end
    assert @idea.reload.phase_open?
  end

  test "stuck and declined need a reason, the story is otherwise optional" do
    log_in @coordinator
    %w[stuck declined].each { |phase| move @idea, phase: phase }
    assert_equal 0, IdeaStep.count
    move @idea, phase: "stuck", story: "No reply for two months."
    assert @idea.reload.phase_stuck?
    move @idea, phase: "in_progress"
    assert @idea.reload.phase_in_progress?
    move @idea, phase: "in_progress", happened_on: Date.tomorrow
    move @idea, phase: "nonsense"
    assert_equal 2, IdeaStep.count
  end

  test "only the latest step can be undone" do
    log_in @coordinator
    move @idea, phase: "taken_up"
    move @idea, phase: "filed", letter: upload("%PDF-1.4 letter")
    first, last = @idea.steps.to_a
    delete step_path(first)
    assert_response :not_found
    delete step_path(last)
    assert @idea.reload.phase_taken_up?
    assert_equal 0, StoredFile.count
    delete step_path(first)
    assert @idea.reload.phase_open?
  end

  test "a letter is seen only by the people working on the idea" do
    @idea.collaborators.create!(user: @helper)
    log_in @coordinator
    move @idea, phase: "filed", reference_number: "R/12", letter: upload("%PDF-1.4 letter"), photo: upload(PNG)
    letter, photo = StoredFile.letter.sole, StoredFile.photo.sole

    [ @coordinator, @helper, create_user(place: @area, admin: true) ].each do |user|
      log_in user
      get file_path(letter)
      assert_response :success
      assert_equal "application/pdf", response.media_type
      assert_match "no-store", response.headers["Cache-Control"]
    end
    [ @author, create_user(place: create_area(name: "Hill Side"), coordinator: true) ].each do |user|
      log_in user
      get file_path(letter)
      assert_response :not_found
      get idea_path(@idea)
      assert_no_match file_path(letter), response.body
    end

    delete session_path
    get file_path(letter)
    assert_response :not_found
    get file_path(photo)
    assert_response :success
    @idea.update!(hidden_at: Time.current)
    get file_path(photo)
    assert_response :not_found
  end

  test "files are checked by their contents and size" do
    log_in @coordinator
    move @idea, phase: "filed", letter: upload("<script>alert(1)</script>", name: "letter.pdf")
    move @idea, phase: "filed", photo: upload("%PDF-1.4 letter")
    move @idea, phase: "filed", letter: upload("%PDF-1.4" + "x" * StoredFile::MAX_SIZE)
    assert_equal [ 0, 0 ], [ IdeaStep.count, StoredFile.count ]

    log_in @author
    post ideas_path, params: { title: "Benches", topic: "parks", concern: "Nowhere to sit", photo: upload(PNG) }
    get idea_path(Idea.last)
    assert_equal file_path(StoredFile.sole), props["photo"]
  end

  test "candidates can't work on ideas, and people working on ideas can't stand" do
    create_candidate(@area, user: @author)
    unverified = create_user(place: @area, level: :unverified)
    log_in @coordinator
    [ @author, unverified ].each { |user| post idea_collaborators_path(@idea), params: { email_address: user.email_address } }
    assert_equal 0, Collaborator.count

    @idea.collaborators.create!(user: @helper)
    assert_not @area.candidates.new(name: "Asha", user: @helper).valid?
    log_in @helper
    delete collaborator_path(Collaborator.sole)
    assert @area.candidates.new(name: "Asha", user: @helper).valid?
  end

  test "an idea that people are working on outlives its author" do
    untouched = create_idea(@author, title: "Street lights")
    log_in @coordinator
    move @idea, phase: "taken_up"
    log_in @author
    delete idea_path(@idea)
    assert Idea.exists?(@idea.id)

    delete account_path, params: { password: SampleData::PASSWORD }
    assert_not Idea.exists?(untouched.id)
    get idea_path(@idea)
    assert_response :success
    assert_nil props.dig("idea", "author")
    [ ideas_path, place_path(@area) ].each { |path| get(path) && assert_response(:success) }

    log_in @coordinator
    get place_management_path(@area)
    assert_response :success
    delete account_path, params: { password: SampleData::PASSWORD }
    get idea_path(@idea)
    assert_nil props["steps"].first["author"]
  end

  test "finished ideas stay out of a new manifesto" do
    @idea.vote!(@helper, 1)
    assert_equal [ @idea ], Manifesto.choices_for(@area).to_a
    @idea.vote!(@helper, -1)
    assert_empty Manifesto.choices_for(@area)
    @idea.vote!(@helper, 1)
    @idea.update!(phase: "done")
    assert_empty Manifesto.choices_for(@area)
  end

  private
    def move(idea, **params)
      post idea_steps_path(idea), params: { happened_on: Date.current, **params }
    end

    def upload(content, name: "file")
      Rack::Test::UploadedFile.new(StringIO.new(content), "image/png", original_filename: name)
    end
end
