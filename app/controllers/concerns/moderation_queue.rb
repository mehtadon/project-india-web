# Lists of reported and hidden posts, for one area or for everywhere.
module ModerationQueue
  private
    def reported_posts(place = nil)
      moderated_models(place).flat_map do |model, records|
        counts = Report.where(reportable_type: model.name).group(:reportable_id).count
        records.visible.where(id: counts.keys).limit(100).map { |record| post_props(record).merge(reports: counts[record.id]) }
      end.sort_by { |post| -post[:reports] }
    end

    def hidden_posts(place = nil)
      moderated_models(place).flat_map do |_model, records|
        records.where.not(hidden_at: nil).order(hidden_at: :desc).limit(25).map { |record| post_props(record) }
      end
    end

    def moderated_models(place)
      ReportsController::REPORTABLE.values.map { |model| [ model, place ? model.in_place(place) : model.all ] }
    end

    def post_props(record)
      { type: record.model_name.element, id: record.id, author: record.user&.name, text: record.moderation_text, path: post_path(record) }
    end

    def post_path(record)
      case record
      when Comment then idea_path(record.idea_id)
      when Question then candidate_path(record.candidate_id)
      when ProgressUpdate then manifesto_item_path(record.manifesto_item_id)
      else polymorphic_path(record)
      end
    end
end
