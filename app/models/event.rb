class Event < ApplicationRecord
  include Moderated

  belongs_to :place
  belongs_to :user
  belongs_to :manifesto_item, optional: true
  has_many :event_signups, dependent: :destroy
  has_many :volunteers, through: :event_signups, source: :user

  enum :status, { pending: "pending", approved: "approved", declined: "declined", cancelled: "cancelled" }

  normalizes :title, :organiser, :location, with: ->(text) { text.squish }

  validates :title, presence: true, length: { maximum: 120 }
  validates :description, presence: true, length: { maximum: 3000 }
  validates :organiser, presence: true, length: { maximum: 100 }
  validates :location, presence: true, length: { maximum: 200 }
  validates :starts_at, :ends_at, presence: true
  validates :starts_at, comparison: { greater_than: -> { Time.current }, message: :past }, on: :create, if: :starts_at
  validates :ends_at, comparison: { greater_than: :starts_at, message: :before_start }, if: -> { starts_at && ends_at }
  validates :capacity, numericality: { only_integer: true, in: 1..10_000 }, allow_nil: true
  validate :manifesto_item_from_same_place

  scope :upcoming, -> { where(ends_at: Time.current..).order(:starts_at) }
  scope :finished, -> { where(ends_at: ...Time.current).order(starts_at: :desc) }
  scope :listed, -> { visible.approved }

  def self.in_place(place)
    where(place: place)
  end

  def visible_to?(viewer)
    return true if !hidden? && (approved? || cancelled?) && place.visible_to?(viewer)
    viewer.present? && (viewer.id == user_id || viewer.manages?(place))
  end

  def over?
    ends_at.past?
  end

  def full?
    capacity.present? && event_signups_count >= capacity
  end

  # Locks the event so that two people can't take the last place.
  def sign_up!(volunteer)
    with_lock do
      return true if event_signups.exists?(user: volunteer)
      return false if full? || !approved? || hidden? || over?
      event_signups.create!(user: volunteer)
      true
    end
  end

  def cancel!
    return if cancelled?
    were_public = approved?
    cancelled!
    volunteers.find_each { |volunteer| NoticeMailer.notify(:event_cancelled, volunteer, self) } if were_public && !over?
  end

  def moderation_text
    [ title, description, "#{organiser}, #{location}" ].join("\n")
  end

  private
    def manifesto_item_from_same_place
      errors.add(:manifesto_item, :invalid) if manifesto_item && manifesto_item.place.id != place_id
    end
end
