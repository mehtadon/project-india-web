require "csv"

# Adds the places listed in a CSV file, so an admin can prepare cities and areas in a spreadsheet.
#
# Columns: state, city, area. Any other column, like source or notes, is ignored.
# A row with only a state is a state, one with a city too is a city, and one with all three is an area.
# Imported places are approved. A place that is already there is left alone, or approved if it was waiting.
# A state is only added by a row of its own, so a misspelt state in a city row stops the import.
class PlaceImport
  Result = Struct.new(:added, :approved, :unchanged, :errors, keyword_init: true) do
    def ok? = errors.empty?
  end

  def initialize(path)
    @path = path
  end

  # Checks every row first and changes nothing if any is wrong. With dry_run, reports what would change.
  # The places already there are read once and new areas are added in batches,
  # so a file with thousands of wards takes a few queries, not thousands.
  def run(dry_run: false)
    rows, errors = read
    return Result.new(added: 0, approved: 0, unchanged: 0, errors: errors) if errors.any?

    counts = Hash.new(0)
    Place.transaction do
      @known = Place.all.index_by { |place| key_for(place.parent_id, place.name) }
      @seen = Set.new
      @new_areas = []
      rows.each do |line, names|
        names.each_with_index.inject(nil) do |parent, (name, depth)|
          place, change = place_for(parent, name, Place::KINDS[depth], own_row: depth == names.size - 1)
          break errors << "Line #{line}: there's no state called \"#{name}\". Check the spelling, or add a row for the state." unless place

          counts[change] += 1 if change
          place
        end
      end
      @new_areas.each_slice(1_000) { |batch| Place.insert_all(batch) }
      raise ActiveRecord::Rollback if dry_run || errors.any?
    end

    Result.new(added: counts[:added], approved: counts[:approved], unchanged: counts[:unchanged], errors: errors)
  end

  private
    def read
      errors = []
      rows = []
      table = CSV.read(@path, headers: true, encoding: "bom|utf-8", header_converters: ->(header) { header.to_s.strip.downcase })
      return [ rows, [ "The file needs a header row with state, city and area." ] ] unless table.headers.include?("state")

      table.each.with_index(2) do |row, line|
        names = row.to_h.values_at("state", "city", "area").map { |value| value.to_s.squish.presence }
        next if names.none?

        if names.compact.size != names.take_while(&:present?).size
          errors << "Line #{line}: fill in the state and city before the area."
        elsif (long = names.compact.find { |name| name.length > 100 })
          errors << "Line #{line}: \"#{long.truncate(30)}\" is longer than 100 letters."
        else
          rows << [ line, names.compact ]
        end
      end
      [ rows, errors ]
    rescue CSV::MalformedCSVError => error
      [ [], [ "The file isn't valid CSV: #{error.message}" ] ]
    end

    # Finds or adds one place, and says what changed the first time the place comes up.
    def place_for(parent, name, kind, own_row:)
      key = key_for(parent&.id, name)
      place = @known[key]
      change =
        if place.nil?
          return if kind == "state" && !own_row

          place = @known[key] = add(parent, name, kind)
          :added
        elsif place.pending?
          place.approve!
          :approved
        else
          :unchanged
        end
      [ place, (change if @seen.add?(key)) ]
    end

    # States and cities are saved at once, since places go inside them. Areas wait to be added in batches.
    def add(parent, name, kind)
      attributes = { parent_id: parent&.id, name: name, kind: kind, status: "approved" }
      return Place.create!(attributes) unless kind == "area"

      @new_areas << attributes
      Place.new(attributes)
    end

    # Names match in any letter case and with or without accents, as the database compares them.
    def key_for(parent_id, name)
      [ parent_id, name.to_s.unicode_normalize(:nfkd).gsub(/\p{Mn}/, "").downcase ]
    end
end
