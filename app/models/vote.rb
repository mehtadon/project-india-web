# One person's vote for or against an idea in their own area. Change votes through Idea#vote!, which keeps the counts right.
class Vote < ApplicationRecord
  VALUES = [ 1, -1 ].freeze

  belongs_to :user
  belongs_to :idea

  validates :value, inclusion: { in: VALUES }
  validate :voter_lives_there, on: :create

  # Votes count once the voter's email is verified.
  scope :counted, -> { joins(:user).where.not(users: { verification_level: User.verification_levels[:unverified] }) }

  private
    def voter_lives_there
      errors.add(:base, :not_a_resident) if user && idea && user.place_id != idea.place_id
    end
end
