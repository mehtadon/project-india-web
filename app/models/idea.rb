class Idea < ApplicationRecord
  include Moderated

  TOPICS = %w[roads water waste safety parks schools health transport other].freeze
  PHASES = %w[open taken_up filed in_progress done stuck declined].freeze
  CLOSED = %w[done declined].freeze

  belongs_to :user, optional: true
  belongs_to :place
  has_many :votes, dependent: :delete_all
  has_many :comments, dependent: :destroy
  has_many :manifesto_items, dependent: :nullify
  has_many :files, class_name: "StoredFile", dependent: :delete_all
  has_many :steps, -> { order(:id) }, class_name: "IdeaStep", dependent: :destroy, inverse_of: :idea
  has_many :collaborators, dependent: :delete_all
  has_many :people_working, through: :collaborators, source: :user

  enum :phase, PHASES.index_by(&:itself), prefix: true

  validates :user, presence: true, on: :create
  validates :title, presence: true, length: { maximum: 120 }
  validates :concern, presence: true, length: { maximum: 3000 }
  validates :solution, length: { maximum: 3000 }
  validates :topic, inclusion: { in: TOPICS }

  # Votes for minus votes against, then the newest.
  scope :ranked, -> { order(Arel.sql("ideas.supports_count - ideas.opposes_count DESC"), created_at: :desc) }
  scope :unfinished, -> { where.not(phase: CLOSED) }
  scope :unfinished_first, -> { order(Arel.sql("ideas.phase IN ('done', 'declined')")) }

  def self.in_place(place)
    where(place: place)
  end

  def visible_to?(user)
    !hidden? && place.visible_to?(user)
  end

  def closed?
    CLOSED.include?(phase)
  end

  # Locks the idea so that votes given at the same moment are all counted.
  def vote!(voter, value)
    with_lock do
      votes.find_or_initialize_by(user: voter).update!(value: value)
      count_votes
    end
  end

  def withdraw_vote!(voter)
    with_lock do
      votes.where(user: voter).delete_all
      count_votes
    end
  end

  def recount_votes!
    with_lock { count_votes }
  end

  # Supporters who told us they're registered to vote in this area.
  def local_voters_count
    votes.counted.where(value: 1, users: { voter_registration: "here" }).count
  end

  def moderation_text
    [ title, concern, solution ].compact_blank.join("\n")
  end

  private
    def count_votes
      counts = votes.counted.group(:value).count
      update_columns(supports_count: counts.fetch(1, 0), opposes_count: counts.fetch(-1, 0))
    end
end
