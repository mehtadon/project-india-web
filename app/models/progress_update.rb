class ProgressUpdate < ApplicationRecord
  include Moderated

  belongs_to :manifesto_item
  belongs_to :user

  validates :body, presence: true, length: { maximum: 2000 }
  validates :source_url, length: { maximum: 500 }, format: { with: %r{\Ahttps?://[^\s]+\z}, message: :web_address, allow_blank: true }
  validates :progress, inclusion: { in: ManifestoItem::PROGRESS }, allow_nil: true

  normalizes :source_url, with: ->(url) { url.strip.presence }

  # An update from someone who looks after the area can also move the status.
  after_create { manifesto_item.update!(progress: progress) if progress }

  delegate :place, to: :manifesto_item

  # Residents, the area's candidates and the people who look after it.
  def self.allowed?(user, place)
    user.place_id == place.id || user.manages?(place) || place.candidates.where(user: user).any?(&:active?)
  end

  def self.in_place(place)
    joins(manifesto_item: :manifesto).where(manifestos: { place_id: place.id })
  end

  def moderation_text
    [ body, source_url ].compact_blank.join("\n")
  end
end
