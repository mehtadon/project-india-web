class HelpRequest < ApplicationRecord
  TOPICS = %w[address_proof filling_form finding_officer application_stuck other].freeze
  # Twelve digits in a row, as in an Aadhaar number, or a voter ID number such as ABC1234567.
  ID_NUMBERS = /(?<!\d)\d{4}[ -]?\d{4}[ -]?\d{4}(?!\d)|\b[A-Z]{3}\d{7}\b/i

  enum :status, { open: "open", contacted: "contacted", done: "done" }, prefix: true

  validates :name, presence: true, length: { maximum: 60 }
  validates :contact, presence: true, length: { maximum: 120 }
  validates :location, presence: true, length: { maximum: 120 }
  validates :topic, inclusion: { in: TOPICS }
  validates :message, length: { maximum: 2000 }, format: { without: ID_NUMBERS, message: :id_number }
  validates :consented_at, presence: { message: :consent }
end
