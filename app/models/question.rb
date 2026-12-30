class Question < ApplicationRecord
  include Moderated

  belongs_to :candidate
  belongs_to :user

  validates :body, presence: true, length: { maximum: 1000 }
  validates :answer, length: { maximum: 2000 }

  delegate :place, to: :candidate

  def self.in_place(place)
    joins(:candidate).where(candidates: { place_id: place.id })
  end

  def moderation_text
    [ body, answer ].compact_blank.join("\n\n")
  end
end
