class CandidateAnswer < ApplicationRecord
  STANCES = %w[yes partly no].freeze

  belongs_to :candidate
  belongs_to :manifesto_item

  validates :stance, inclusion: { in: STANCES }
  validates :note, length: { maximum: 1000 }
  validate :same_place

  private
    def same_place
      errors.add(:manifesto_item, :invalid) if candidate && manifesto_item && candidate.place_id != manifesto_item.place.id
    end
end
