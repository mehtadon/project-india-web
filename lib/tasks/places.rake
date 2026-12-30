namespace :places do
  desc "Add the states, cities and areas in a CSV file: bin/rails places:import [FILE=db/data/places.csv] [DRY_RUN=1]"
  task import: :environment do
    path = ENV.fetch("FILE", Rails.root.join("db/data/places.csv").to_s)
    abort "There's no file at #{path}." unless File.exist?(path)

    dry_run = ENV["DRY_RUN"].present?
    result = PlaceImport.new(path).run(dry_run: dry_run)
    abort "Nothing was imported:\n#{result.errors.join("\n")}" unless result.ok?

    summary = "#{result.added} added, #{result.approved} approved, #{result.unchanged} already there."
    puts dry_run ? "Dry run, nothing saved: #{summary}" : summary
  end
end
