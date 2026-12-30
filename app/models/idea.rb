class Idea < ApplicationRecord
  include Moderated

  TOPICS = %w[roads water waste safety parks schools health transport other].freeze

  belongs_to :user
  belongs_to :place
  has_many :supports, dependent: :destroy
  has_many :comments, dependent: :destroy

  validates :title, presence: true, length: { maximum: 120 }
  validates :concern, presence: true, length: { maximum: 3000 }
  validates :solution, length: { maximum: 3000 }
  validates :topic, inclusion: { in: TOPICS }

  scope :ranked, -> { order(supports_count: :desc, created_at: :desc) }

  def visible_to?(user)
    !hidden? && place.visible_to?(user)
  end
end
