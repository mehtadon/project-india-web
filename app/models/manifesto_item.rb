class ManifestoItem < ApplicationRecord
  PROGRESS = %w[not_started in_progress done stuck].freeze

  belongs_to :manifesto
  belongs_to :idea, optional: true
  has_many :answers, class_name: "CandidateAnswer", dependent: :destroy
  has_many :updates, class_name: "ProgressUpdate", dependent: :destroy
  has_many :events, dependent: :nullify

  enum :progress, PROGRESS.index_by(&:itself), prefix: true

  delegate :place, to: :manifesto

  # The same idea in every version of the manifesto, so its history isn't lost when a new one is published.
  def versions
    return self.class.where(id: id) if idea_id.nil?
    self.class.where(idea_id: idea_id, manifesto_id: place.manifestos.select(:id))
  end
end
