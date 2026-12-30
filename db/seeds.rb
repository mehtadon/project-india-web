# States, union territories and their cities come from db/data/places.csv. Areas are added by people as they join.
result = PlaceImport.new(Rails.root.join("db/data/places.csv")).run
abort "The places file has problems:\n#{result.errors.join("\n")}" unless result.ok?
puts "Places: #{result.added} added, #{result.approved} approved, #{result.unchanged} already there."
