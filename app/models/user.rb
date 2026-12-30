class User < ApplicationRecord
  has_secure_password

  belongs_to :place
  # Tells volunteers before their events disappear with the account.
  before_destroy(prepend: true) { events.approved.upcoming.each(&:cancel!) }

  has_many :sessions, dependent: :destroy
  has_many :supports, dependent: :destroy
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
    verification_email! unless verified?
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

  # One person speaks for one area, so support given in the old area is withdrawn.
  def move_to!(new_place)
    return if new_place == place

    transaction do
      self.coordinator = false
      supports.joins(:idea).where.not(ideas: { place_id: new_place.id }).find_each(&:destroy!)
      update!(place: new_place)
    end
  end

  private
    def place_is_an_area
      errors.add(:place, :blank) if place && !place.kind_area?
    end

    def manager_is_not_a_candidate
      errors.add(:base, :candidate) if candidates.where.not(status: "past").exists?
    end
end
