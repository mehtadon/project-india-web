require "test_helper"

class IdeasTest < ActionDispatch::IntegrationTest
  setup do
    @area = create_area
    @author = create_user(place: @area)
    @idea = create_idea(@author)
  end

  test "anyone can read ideas, most supported first" do
    popular = create_idea(@author, title: "Street lights")
    popular.supports.create!(user: @author)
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

  test "supporting twice counts once and can be undone" do
    log_in @author
    2.times { post idea_support_path(@idea) }
    assert_equal 1, @idea.reload.supports_count
    delete idea_support_path(@idea)
    assert_equal 0, @idea.reload.supports_count
  end

  test "people from elsewhere can comment but not support" do
    log_in create_user(place: create_area(name: "Hill Side"))
    post idea_support_path(@idea)
    assert_equal 0, @idea.reload.supports_count
    post idea_comments_path(@idea), params: { body: "We solved this with a joint schedule." }
    assert_equal 1, @idea.reload.comments_count
  end

  test "unverified people cannot post, support or comment" do
    log_in create_user(place: @area, level: :unverified)
    assert_no_difference [ "Idea.count", "Support.count", "Comment.count" ] do
      post ideas_path, params: { title: "x", topic: "roads", concern: "y" }
      post idea_support_path(@idea)
      post idea_comments_path(@idea), params: { body: "hi" }
    end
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
end
