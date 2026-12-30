class Place < ApplicationRecord
  # Each kind of place sits inside the one before it.
  KINDS = %w[state city area].freeze

  belongs_to :parent, class_name: "Place", optional: true
  has_many :children, class_name: "Place", foreign_key: :parent_id, dependent: :restrict_with_error, inverse_of: :parent
  has_many :users, dependent: :restrict_with_error
  has_many :ideas, dependent: :restrict_with_error
  has_many :manifestos, dependent: :restrict_with_error
  has_many :candidates, dependent: :restrict_with_error
  has_many :events, dependent: :restrict_with_error

  enum :kind, KINDS.index_by(&:itself), prefix: true
  enum :status, { pending: "pending", approved: "approved" }

  normalizes :name, with: ->(name) { name.squish }

  validates :name, presence: true, length: { maximum: 100 }, uniqueness: { scope: :parent_id, case_sensitive: false }
  validate :parent_is_the_kind_above

  # Finds a place by name inside a parent, or adds it for an admin to review.
  def self.find_or_suggest(parent:, name:)
    name = name.to_s.squish
    return if parent.nil? || parent.kind_area? || name.blank?

    kind = KINDS[KINDS.index(parent.kind) + 1]
    parent.children.find_by(name: name) || create!(parent: parent, name: name, kind: kind)
  rescue ActiveRecord::RecordNotUnique
    parent.children.find_by(name: name)
  end

  # Puts names in the order people expect in a list: "Ward 2" before "Ward 10".
  def self.sort_key(name)
    name.downcase.gsub(/\d+/) { |digits| digits.rjust(6, "0") }
  end

  def full_name
    [ self, parent, parent&.parent ].compact.map(&:name).join(", ")
  end

  def visible_to?(user)
    approved? || (user.present? && (user.admin? || user.place_id == id))
  end

  def current_manifesto
    manifestos.newest_first.first
  end

  # Approving an area also approves the city it was suggested with.
  def approve!
    transaction do
      parent&.approve! if parent&.pending?
      approved!
    end
  end

  # Folds a duplicate into the place people should be using instead.
  def merge_into!(target)
    raise ArgumentError, "can only merge places of the same kind" if target == self || target.kind != kind

    transaction do
      children.each do |child|
        twin = target.children.find_by(name: child.name)
        twin ? child.merge_into!(twin) : child.update!(parent: target)
      end
      users.update_all(place_id: target.id)
      [ ideas, manifestos, candidates, events ].each { |records| records.update_all(place_id: target.id) }
      reload.destroy!
    end
  end

  private
    def parent_is_the_kind_above
      expected = kind.present? && KINDS.index(kind).positive? ? KINDS[KINDS.index(kind) - 1] : nil
      errors.add(:parent, :invalid) if parent&.kind != expected
    end
end
