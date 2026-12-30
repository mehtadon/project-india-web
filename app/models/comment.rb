class Comment < ApplicationRecord
  include Moderated

  belongs_to :user
  belongs_to :idea, counter_cache: true

  validates :body, presence: true, length: { maximum: 2000 }
end
