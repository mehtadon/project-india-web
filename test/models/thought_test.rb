require "test_helper"

class ThoughtTest < ActiveSupport::TestCase
  test "every markdown file loads with a title, date and text, newest first" do
    thoughts = Thought.all
    assert_equal Dir[Thought::DIRECTORY.join("*.md")].size, thoughts.size
    assert thoughts.all? { |thought| thought.title.present? && thought.content.present? }
    assert_equal thoughts.map(&:date).sort.reverse, thoughts.map(&:date)
  end
end
