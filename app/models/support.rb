class Support < ApplicationRecord
  belongs_to :user
  belongs_to :idea, counter_cache: true

  validate :supporter_lives_there, on: :create

  private
    def supporter_lives_there
      errors.add(:base, :not_a_resident) if user && idea && user.place_id != idea.place_id
    end
end
