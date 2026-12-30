require "test_helper"

class PlaceImportTest < ActiveSupport::TestCase
  def import(csv, **options)
    file = Tempfile.new([ "places", ".csv" ])
    file.write(csv)
    file.close
    PlaceImport.new(file.path).run(**options)
  ensure
    file&.unlink
  end

  test "adds states, cities and areas as approved places" do
    result = import("state,city,area,source\nGoa,,,\nGoa,Panaji,,https://example.com\nGoa,Panaji,Ward 1,\n")

    assert result.ok?, result.errors.inspect
    assert_equal 3, result.added
    area = Place.find_by!(name: "Ward 1")
    assert area.kind_area? && area.approved?
    assert_equal "Ward 1, Panaji, Goa", area.full_name
  end

  test "running it again changes nothing" do
    csv = "state,city,area\nGoa,,\nGoa,Panaji,\n"
    import(csv)
    result = import(csv)

    assert_equal [ 0, 0, 2 ], [ result.added, result.approved, result.unchanged ]
  end

  test "approves a place that was waiting, matching names in any letter case" do
    city = Place.find_or_suggest(parent: create_area.parent.parent, name: "Mysuru")
    result = import("state,city,area\nkarnataka,MYSURU,\n")

    assert_equal 1, result.approved
    assert city.reload.approved?
  end

  test "an area row adds its city when it is missing" do
    result = import("state,city,area\nGoa,,\nGoa,Margao,Fatorda\n")

    assert_equal 3, result.added
    assert Place.find_by!(name: "Margao").kind_city?
  end

  test "a misspelt state stops the whole import" do
    result = import("state,city,area\nGoa,,\nGoa,Panaji,\nKarnatka,Mysuru,\n")

    assert_not result.ok?
    assert_match "Line 4", result.errors.first
    assert_not Place.exists?(name: "Panaji")
    assert_not Place.exists?(name: "Goa")
  end

  test "an area without a city is refused" do
    result = import("state,city,area\nGoa,,Fatorda\n")

    assert_equal [ "Line 2: fill in the state and city before the area." ], result.errors
  end

  test "a dry run saves nothing" do
    result = import("state,city,area\nGoa,,\n", dry_run: true)

    assert_equal 1, result.added
    assert_not Place.exists?(name: "Goa")
  end

  test "reads files saved by spreadsheets, with a byte order mark and spaces" do
    result = import("\uFEFFState , City,Area\n  Goa  ,,\n")

    assert result.ok?, result.errors.inspect
    assert Place.exists?(name: "Goa", kind: "state")
  end

  test "a long list of areas takes a few queries, not one for each area" do
    rows = (1..300).map { |number| "Goa,Panaji,Ward #{number}" }
    queries = 0
    counter = ->(*, payload) { queries += 1 unless payload[:name].in?([ "SCHEMA", "TRANSACTION" ]) }
    result = ActiveSupport::Notifications.subscribed(counter, "sql.active_record") do
      import("state,city,area\nGoa,,\n#{rows.join("\n")}\n")
    end

    assert_equal 302, result.added
    assert_equal 300, Place.find_by!(name: "Panaji").children.approved.count
    assert_operator queries, :<, 20
  end

  test "the wards file in the app imports cleanly after the places file" do
    PlaceImport.new(Rails.root.join("db/data/places.csv")).run
    result = PlaceImport.new(Rails.root.join("db/data/wards.csv")).run(dry_run: true)

    assert result.ok?, result.errors.first(5).join("\n")
    assert_operator result.added, :>, 10_000
  end

  test "the places file in the app imports cleanly" do
    result = PlaceImport.new(Rails.root.join("db/data/places.csv")).run(dry_run: true)

    assert result.ok?, result.errors.first(5).join("\n")
    assert_operator result.added, :>=, 36
  end
end
