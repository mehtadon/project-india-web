require "test_helper"

class PlaceTest < ActiveSupport::TestCase
  test "suggesting a place reuses one with the same name in any letter case" do
    area = create_area(name: "Lake View")
    assert_equal area, Place.find_or_suggest(parent: area.parent, name: "  lake   view ")
  end

  test "a suggested place waits for review and sits one level below its parent" do
    area = Place.find_or_suggest(parent: create_area.parent, name: "Hill Side")
    assert area.pending?
    assert area.kind_area?
  end

  test "approving an area approves its new city too" do
    state = create_area.parent.parent
    city = Place.find_or_suggest(parent: state, name: "New Town")
    area = Place.find_or_suggest(parent: city, name: "Ward 1")
    area.approve!
    assert city.reload.approved?
  end

  test "merging a city moves its people and ideas and joins areas with the same name" do
    kept = create_area(name: "Ward 1", city: "Bengaluru")
    duplicate = create_area(name: "ward 1", city: "Bangalore", status: "pending")
    only_there = create_area(name: "Ward 2", city: "Bangalore", status: "pending")
    user = create_user(place: duplicate)
    idea = create_idea(user)

    duplicate.parent.merge_into!(kept.parent)

    assert_equal kept, user.reload.place
    assert_equal kept, idea.reload.place
    assert_equal kept.parent, only_there.reload.parent
    assert_not Place.exists?(duplicate.id)
  end

  test "places of different kinds cannot be merged" do
    area = create_area
    assert_raises(ArgumentError) { area.merge_into!(area.parent) }
  end
end
