class Candidate < ApplicationRecord
  include Moderated

  belongs_to :place
  belongs_to :user, optional: true
  has_many :answers, class_name: "CandidateAnswer", dependent: :destroy
  has_many :questions, dependent: :destroy

  # "past" candidates stay on record but can no longer answer.
  enum :status, { pending: "pending", approved: "approved", elected: "elected", past: "past" }

  normalizes :name, :party, with: ->(text) { text.squish.presence }

  validates :name, presence: true, length: { maximum: 60 }
  validates :party, length: { maximum: 80 }
  validates :statement, length: { maximum: 3000 }
  validate :one_active_candidacy, on: :create
  validate :not_a_coordinator
  validate :not_a_collaborator, on: :create

  # The same neutral order everywhere: whoever holds the seat, then by name, then past candidates.
  scope :listed, -> { visible.where.not(status: "pending").order(Arel.sql("FIELD(candidates.status, 'elected', 'approved', 'past')"), :name) }

  def self.in_place(place)
    where(place: place)
  end

  def active?
    (approved? || elected?) && !hidden?
  end

  def visible_to?(viewer)
    return true if !pending? && !hidden? && place.visible_to?(viewer)
    viewer.present? && (viewer.id == user_id || viewer.manages?(place))
  end

  # Answers can change until the candidate is elected. After that they're promises, so only new ones can be added.
  def answer!(manifesto_item, stance:, note: nil)
    answer = answers.find_or_initialize_by(manifesto_item: manifesto_item)
    return if elected? && answer.persisted?
    stance.present? ? answer.update!(stance: stance, note: note) : answer.destroy!
  end

  def moderation_text
    [ name, party, statement, *answers.map(&:note) ].compact_blank.join("\n")
  end

  # Only one person holds the seat at a time.
  def elect!
    transaction do
      place.candidates.elected.where.not(id: id).find_each(&:past!)
      elected!
    end
  end

  private
    def one_active_candidacy
      errors.add(:base, :already_a_candidate) if user&.standing?
    end

    # The people who run an area's page must not be competing for its votes.
    def not_a_coordinator
      errors.add(:base, :coordinator) if user&.manager? && !past?
    end

    # Nor may they use the area's ideas for their own campaign.
    def not_a_collaborator
      errors.add(:base, :collaborator) if user&.collaborators&.exists?
    end
end
