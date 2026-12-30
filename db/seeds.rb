# States, union territories and their cities come from db/data/places.csv, and each city's wards from db/data/wards.csv.
%w[places wards].each do |file|
  result = PlaceImport.new(Rails.root.join("db/data/#{file}.csv")).run
  abort "db/data/#{file}.csv has problems:\n#{result.errors.join("\n")}" unless result.ok?
  puts "#{file.capitalize}: #{result.added} added, #{result.approved} approved, #{result.unchanged} already there."
end
