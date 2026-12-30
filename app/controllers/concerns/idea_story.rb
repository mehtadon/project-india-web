# The steps an idea has been through, as props.
module IdeaStory
  private
    def public_steps(idea)
      photos = idea.files.details.photo.where.not(idea_step: nil).group_by(&:idea_step_id)
      idea.steps.includes(:user).reverse.map do |step|
        {
          id: step.id, phase: step.phase, happenedOn: step.happened_on.iso8601, office: step.office, referenceNumber: step.reference_number,
          story: step.story, author: step.user&.name, photo: photo_path(photos[step.id]&.first)
        }
      end
    end

    # Only for the people working on the idea.
    def letters(idea)
      idea.files.details.letter.map { |file| { stepId: file.idea_step_id, path: file_path(file) } }
    end

    def photo_path(file)
      file && file_path(file)
    end
end
