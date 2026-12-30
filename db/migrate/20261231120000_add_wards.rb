# Adds each city's wards from db/data/wards.csv to a database that was set up before the wards were part of the seeds.
# A new database gets them from db/seeds.rb instead.
class AddWards < ActiveRecord::Migration[8.1]
  def up
    return say("There are no places yet, so db/seeds.rb will add the wards.") unless Place.kind_state.exists?

    result = PlaceImport.new(Rails.root.join("db/data/wards.csv")).run
    raise "The wards file has problems:\n#{result.errors.first(5).join("\n")}" unless result.ok?

    say "Wards: #{result.added} added, #{result.approved} approved, #{result.unchanged} already there."
  end

  def down
    # The wards stay, since people may already have joined them.
  end
end
