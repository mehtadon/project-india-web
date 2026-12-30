namespace :places do
  desc "Add the states, cities and areas in db/data/places.csv and wards.csv, or another CSV: bin/rails places:import [FILE=...] [DRY_RUN=1]"
  task import: :environment do
    paths = ENV["FILE"] ? [ ENV["FILE"] ] : %w[places wards].map { |file| Rails.root.join("db/data/#{file}.csv").to_s }
    dry_run = ENV["DRY_RUN"].present?

    # Importing each file in its own run, a dry run of wards.csv only sees the cities already saved.
    paths.each do |path|
      abort "There's no file at #{path}." unless File.exist?(path)

      result = PlaceImport.new(path).run(dry_run: dry_run)
      abort "Nothing was imported from #{File.basename(path)}:\n#{result.errors.join("\n")}" unless result.ok?

      summary = "#{File.basename(path)}: #{result.added} added, #{result.approved} approved, #{result.unchanged} already there."
      puts dry_run ? "Dry run, nothing saved. #{summary}" : summary
    end
  end
end
