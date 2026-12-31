require "test_helper"
require Rails.root.join("db/migrate/20261231130000_restore_ward_names")

class RestoreWardNamesTest < ActiveSupport::TestCase
  test "gives a numbered ward its name back, keeping the people in it" do
    ward = create_area(name: "Ward 36", city: "Bengaluru South")
    user = create_user(place: ward)

    ActiveRecord::Migration.suppress_messages { RestoreWardNames.new.up }

    assert_equal "Beguru", ward.reload.name
    assert_equal ward, user.reload.place
  end

  test "leaves a ward alone when the name is already taken in its city" do
    ward = create_area(name: "Ward 36", city: "Bengaluru South")
    create_area(name: "Beguru", city: "Bengaluru South")

    ActiveRecord::Migration.suppress_messages { RestoreWardNames.new.up }

    assert_equal "Ward 36", ward.reload.name
  end
end
