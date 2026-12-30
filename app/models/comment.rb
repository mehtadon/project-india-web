class Comment < ApplicationRecord
  include Moderated

  belongs_to :user
  belongs_to :idea, counter_cache: true

  validates :body, presence: true, length: { maximum: 2000 }

  delegate :place, to: :idea

  def self.in_place(place)
    joins(:idea).where(ideas: { place_id: place.id })
  end

  def moderation_text
    body
  end
end
