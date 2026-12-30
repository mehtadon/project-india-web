# The most supported ideas of an area, published together for candidates to answer.
class Manifesto < ApplicationRecord
  MAX_ITEMS = 10
  CHOICES = 20

  belongs_to :place
  belongs_to :user, optional: true
  has_many :items, -> { order(:position) }, class_name: "ManifestoItem", dependent: :destroy, inverse_of: :manifesto

  validates :items, length: { in: 1..MAX_ITEMS }

  scope :newest_first, -> { order(created_at: :desc, id: :desc) }

  # Ideas that can go in: unfinished ones with more votes for than against.
  def self.choices_for(place)
    place.ideas.visible.unfinished.where("supports_count > opposes_count").ranked.limit(CHOICES)
  end

  # The order always follows resident support. The publisher can leave out repeats but can't reorder.
  def self.publish!(place:, user:, idea_ids:)
    ideas = choices_for(place).select { |idea| idea_ids.map(&:to_i).include?(idea.id) }
    manifesto = new(place: place, user: user, ideas_count: place.ideas.visible.count, residents_count: place.users.count)
    progress = place.current_manifesto&.items.to_a.to_h { |item| [ item.idea_id, item.progress ] }
    ideas.each.with_index(1) do |idea, position|
      manifesto.items.build(idea: idea, position: position, progress: progress.fetch(idea.id, "not_started"), **idea.slice(:topic, :title, :concern, :solution, :supports_count, :opposes_count).symbolize_keys)
    end
    manifesto.tap(&:save!)
  end

  # Once someone has answered or reported progress, it's part of the public record.
  def withdrawable?
    items.none? { |item| item.answers.exists? || item.updates.exists? }
  end
end
