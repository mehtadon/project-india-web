# Content that residents can report and admins can hide.
module Moderated
  extend ActiveSupport::Concern

  included do
    has_many :reports, as: :reportable, dependent: :destroy
    scope :visible, -> { where(hidden_at: nil) }
  end

  def hidden?
    hidden_at.present?
  end

  def hide!
    update!(hidden_at: Time.current)
  end

  def restore!
    transaction do
      update!(hidden_at: nil)
      reports.destroy_all
    end
  end
end
