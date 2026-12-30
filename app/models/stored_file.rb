require "marcel"

# A picture or letter of an idea. Letters are only for the people working on it.
class StoredFile < ApplicationRecord
  MAX_SIZE = 3.megabytes
  PICTURES = %w[image/jpeg image/png image/webp].freeze
  TYPES = { "photo" => PICTURES, "letter" => PICTURES + %w[application/pdf] }.freeze

  belongs_to :idea
  belongs_to :idea_step, optional: true

  enum :kind, TYPES.keys.index_by(&:itself)

  validates :data, presence: true
  validate :allowed_size_and_type

  # Everything except the contents, which are large.
  scope :details, -> { select(:id, :idea_id, :idea_step_id, :kind) }

  # Goes by what's in the file, not by its name.
  def upload=(upload)
    self.data = upload.read(MAX_SIZE + 1)
    self.content_type = Marcel::MimeType.for(StringIO.new(data.to_s))
  end

  def visible_to?(viewer)
    letter? ? (viewer.present? && viewer.works_on?(idea)) : idea.visible_to?(viewer)
  end

  private
    def allowed_size_and_type
      errors.add(:base, :too_large) if data && data.bytesize > MAX_SIZE
      errors.add(:base, letter? ? :not_a_letter : :not_a_photo) unless TYPES.fetch(kind, []).include?(content_type)
    end
end
