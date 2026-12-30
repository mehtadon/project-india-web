class User < ApplicationRecord
  has_secure_password

  belongs_to :place
  # Tells volunteers before their events disappear with the account.
  before_destroy(prepend: true) { events.approved.upcoming.each(&:cancel!) }
  # Ideas already being worked on stay, without a name, because other people's work is in them.
  before_destroy(prepend: true) { ideas.where(id: IdeaStep.select(:idea_id)).update_all(user_id: nil) }
  before_destroy(prepend: true) { withdraw_votes }

  has_many :sessions, dependent: :destroy
  has_many :votes, dependent: :delete_all
  has_many :collaborators, dependent: :destroy
  has_many :ideas_worked_on, through: :collaborators, source: :idea
  has_many :reports, dependent: :destroy
  has_many :comments, dependent: :destroy
  has_many :ideas, dependent: :destroy
  has_many :candidates, dependent: :destroy
  has_many :questions, dependent: :destroy
  has_many :progress_updates, dependent: :destroy
  has_many :events, dependent: :destroy
  has_many :event_signups, dependent: :destroy

  # How sure we are that this is one real person. Phone and identity checks come later.
  enum :verification_level, { unverified: 0, email: 1, phone: 2, identity: 3 }, prefix: :verification
  # Whether they're registered to vote in the area where they live.
  enum :voter_registration, { here: "here", not_yet: "not_yet", unsure: "unsure" }, prefix: :votes, validate: { allow_nil: true }

  normalizes :email_address, with: ->(e) { e.strip.downcase }
  normalizes :name, with: ->(name) { name.squish }

  validates :name, presence: true, length: { maximum: 60 }
  validates :email_address, presence: true, uniqueness: { case_sensitive: false }, length: { maximum: 255 },
    format: { with: URI::MailTo::EMAIL_REGEXP, allow_blank: true }
  validates :password, length: { minimum: 8, allow_blank: true }
  validate :place_is_an_area
  validate :manager_is_not_a_candidate, if: :manager?

  generates_token_for(:email_verification, expires_in: 3.days) { email_address }

  def verify_email!
    return if verified?
    verification_email!
    votes.includes(:idea).each { |vote| vote.idea.recount_votes! }
  end

  def verified?
    !verification_unverified?
  end

  # Admins look after every area, coordinators only the one they live in.
  def manages?(some_place)
    admin? || (coordinator? && place_id == some_place.id)
  end

  def manager?
    admin? || coordinator?
  end

  # The people who look after an area work on all its ideas, collaborators only on the ones they've taken up.
  def works_on?(idea)
    manages?(idea.place) || collaborators.exists?(idea: idea)
  end

  # Whether they're a candidate now.
  def standing?
    candidates.where.not(status: "past").exists?
  end

  # One person speaks for one area, so votes given in the old area are withdrawn.
  def move_to!(new_place, voter_registration: nil)
    return if new_place == place

    transaction do
      self.coordinator = false
      withdraw_votes
      update!(place: new_place, voter_registration: voter_registration)
    end
  end

  private
    def withdraw_votes
      votes.includes(:idea).each { |vote| vote.idea.withdraw_vote!(self) }
    end

    def place_is_an_area
      errors.add(:place, :blank) if place && !place.kind_area?
    end

    def manager_is_not_a_candidate
      errors.add(:base, :candidate) if standing?
    end
end
