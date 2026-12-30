require "test_helper"

class IdeasTest < ActionDispatch::IntegrationTest
  setup do
    @area = create_area
    @author = create_user(place: @area)
    @idea = create_idea(@author)
  end

  test "anyone can read ideas, most wanted first" do
    popular = create_idea(@author, title: "Street lights")
    popular.vote!(@author, 1)
    get place_path(@area)
    assert_equal [ popular.id, @idea.id ], props["ideas"].pluck("id")
    get idea_path(@idea)
    assert_response :success
  end

  test "an idea is always posted to the author's own area" do
    log_in @author
    post ideas_path, params: { title: "More trees", topic: "parks", concern: "Too hot", place_id: create_area(name: "Hill Side").id }
    assert_equal @area, Idea.last.place
  end

  test "each person has one vote, which can change or be withdrawn" do
    log_in @author
    2.times { post idea_vote_path(@idea), params: { value: 1 } }
    assert_equal [ 1, 0 ], counts
    post idea_vote_path(@idea), params: { value: -1 }
    assert_equal [ 0, 1 ], counts
    get idea_path(@idea)
    assert_equal(-1, props["vote"])
    delete idea_vote_path(@idea)
    assert_equal [ 0, 0 ], counts
    post idea_vote_path(@idea), params: { value: 5 }
    assert_response :not_found
  end

  test "votes against lower an idea's place in the list" do
    other = create_idea(@author, title: "Street lights")
    voters = Array.new(3) { create_user(place: @area) }
    voters.each { |voter| other.vote!(voter, 1) }
    @idea.vote!(voters[0], 1)
    @idea.vote!(voters[1], 1)
    voters.first(2).each { |voter| other.vote!(voter, -1) }
    get place_path(@area)
    assert_equal [ @idea.id, other.id ], props["ideas"].pluck("id")
  end

  test "voting ends when an idea is done or declined" do
    @idea.update!(phase: "done")
    log_in @author
    post idea_vote_path(@idea), params: { value: 1 }
    assert_equal [ 0, 0 ], counts
  end

  test "a visitor votes first and signs up after" do
    post idea_vote_path(@idea), params: { value: 1 }
    assert_redirected_to new_registration_path
    follow_redirect!
    assert_equal @area.id, props.dig("pendingVote", "areaId")

    post registration_path, params: { name: "Bina", email_address: "bina@example.com", password: SampleData::PASSWORD, voter_registration: "not_yet",
      state_id: @area.parent.parent_id, city_id: @area.parent_id, area_id: @area.id }
    assert_redirected_to idea_path(@idea)
    assert_equal [ 0, 0 ], counts, "a vote counts only once the email is verified"

    user = User.find_by!(email_address: "bina@example.com")
    assert user.votes_not_yet?
    get verification_path(user.generate_token_for(:email_verification))
    assert_equal [ 1, 0 ], counts
  end

  test "a visitor's vote is dropped when they live elsewhere" do
    elsewhere = create_user(place: create_area(name: "Hill Side"))
    post idea_vote_path(@idea), params: { value: 1 }
    log_in elsewhere
    assert_equal 0, Vote.count
  end

  test "the number of local voters is shown only for larger groups" do
    voters = Array.new(5) { create_user(place: @area, voter_registration: "here") }
    voters.first(4).each { |voter| @idea.vote!(voter, 1) }
    get idea_path(@idea)
    assert_nil props["localVotersCount"]
    get place_path(@area)
    assert_equal({ "here" => 5, "notYet" => 0 }, props["registration"])
    @idea.vote!(voters.last, 1)
    get idea_path(@idea)
    assert_equal 5, props["localVotersCount"]
  end

  test "people from elsewhere can comment but not vote" do
    log_in create_user(place: create_area(name: "Hill Side"))
    post idea_vote_path(@idea), params: { value: 1 }
    assert_equal 0, Vote.count
    post idea_comments_path(@idea), params: { body: "We solved this with a joint schedule." }
    assert_equal 1, @idea.reload.comments_count
  end

  test "unverified people cannot post or comment, and their vote waits" do
    log_in create_user(place: @area, level: :unverified)
    assert_no_difference [ "Idea.count", "Comment.count" ] do
      post ideas_path, params: { title: "x", topic: "roads", concern: "y" }
      post idea_comments_path(@idea), params: { body: "hi" }
    end
    post idea_vote_path(@idea), params: { value: 1 }
    assert_equal [ 0, 0 ], counts
    assert_equal 1, Vote.count
  end

  test "people cannot delete each other's posts" do
    comment = @idea.comments.create!(user: @author, body: "Mine")
    log_in create_user(place: @area)
    delete idea_path(@idea)
    assert_response :not_found
    delete comment_path(comment)
    assert_response :not_found
  end

  test "ideas in an unchecked area are seen only by its residents" do
    resident = create_user(place: create_area(name: "Ward 9", status: "pending"))
    idea = create_idea(resident)
    get idea_path(idea)
    assert_response :not_found
    get ideas_path
    assert_not_includes props["ideas"].pluck("id"), idea.id
    log_in resident
    get idea_path(idea)
    assert_response :success
  end

  test "no page gives away an email address" do
    [ ideas_path, place_path(@area), idea_path(@idea) ].each do |path|
      get path
      assert_no_match @author.email_address, response.body
    end
  end
  private
    def counts
      @idea.reload.values_at(:supports_count, :opposes_count)
    end
end
