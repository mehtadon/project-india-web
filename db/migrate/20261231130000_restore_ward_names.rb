# The first ward list called 18 wards "Ward 12" because their names looked like their city's,
# like "Beguru" in Bengaluru South. This gives them back their names; wards.csv now has them too.
class RestoreWardNames < ActiveRecord::Migration[8.1]
  NAMES = {
    [ "Chhattisgarh", "Bhilai-Charoda", "Ward 34" ] => "G.Cabin Charoda Ward",
    [ "Himachal Pradesh", "Hamirpur", "Ward 3" ] => "Jhamiara",
    [ "Himachal Pradesh", "Mandi", "Ward 2" ] => "Purani Mandi",
    [ "Himachal Pradesh", "Mandi", "Ward 5" ] => "Mangwain",
    [ "Himachal Pradesh", "Palampur", "Ward 2" ] => "Palampur Upper",
    [ "Himachal Pradesh", "Palampur", "Ward 3" ] => "Palampur Khas",
    [ "Karnataka", "Bengaluru South", "Ward 13" ] => "Marenahalli South",
    [ "Karnataka", "Bengaluru South", "Ward 36" ] => "Beguru",
    [ "Kerala", "Kannur", "Ward 2" ] => "Kannavu",
    [ "Kerala", "Kannur", "Ward 39" ] => "Kanhira",
    [ "Kerala", "Kochi", "Ward 1" ] => "Fort Kochi",
    [ "Kerala", "Kollam", "Ward 35" ] => "Kollurvila",
    [ "Kerala", "Kollam", "Ward 38" ] => "Akkolil",
    [ "Kerala", "Thiruvananthapuram", "Ward 45" ] => "Thrikannapuram",
    [ "Kerala", "Thiruvananthapuram", "Ward 69" ] => "Thiruvallam",
    [ "Madhya Pradesh", "Sagar", "Ward 19" ] => "Tulsi Nagar",
    [ "Maharashtra", "Chhatrapati Sambhajinagar", "Ward 53" ] => "Aurangpura",
    [ "Uttar Pradesh", "Varanasi", "Ward 3" ] => "Tarana"
  }.freeze

  def up
    NAMES.each do |(state_name, city_name, old_name), new_name|
      city = Place.kind_state.find_by(name: state_name)&.children&.find_by(name: city_name)
      ward = city&.children&.find_by(name: old_name)
      next if ward.nil? || city.children.exists?(name: new_name)

      ward.update!(name: new_name)
    end
  end

  def down
    # The names stay.
  end
end
