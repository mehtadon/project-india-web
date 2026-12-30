# Someone who has taken up one idea. They can move it forward and see its letters.
class Collaborator < ApplicationRecord
  belongs_to :idea
  belongs_to :user

  validates :user_id, uniqueness: { scope: :idea_id }
  validate :can_take_part, on: :create

  private
    def can_take_part
      return unless user
      errors.add(:base, :unverified) unless user.verified?
      errors.add(:base, :candidate) if user.standing?
    end
end
