# One entry in an idea's story: the phase it moved to, what happened, and the proof.
class IdeaStep < ApplicationRecord
  NEEDS_REASON = %w[stuck declined].freeze

  belongs_to :idea
  belongs_to :user, optional: true
  has_many :files, class_name: "StoredFile", dependent: :delete_all, inverse_of: :idea_step

  normalizes :office, :reference_number, with: ->(text) { text.squish.presence }
  normalizes :story, with: ->(text) { text.strip.presence }

  validates :phase, inclusion: { in: ->(_step) { Idea.phases.keys } }
  validates :happened_on, presence: true, comparison: { less_than_or_equal_to: -> { Date.current }, message: :future, allow_nil: true }
  validates :office, length: { maximum: 150 }
  validates :reference_number, length: { maximum: 100 }
  validates :story, length: { maximum: 5000 }
  validates :story, presence: { message: :reason }, if: -> { NEEDS_REASON.include?(phase) }

  after_create { idea.update!(phase: phase) }

  # Undoing is only for the latest step, so the story never gets a hole in it.
  def undo!
    idea.with_lock do
      raise ActiveRecord::RecordNotFound unless idea.steps.last == self
      destroy!
      idea.update!(phase: idea.steps.reload.last&.phase || "open")
    end
  end
end
