class StoredFilesController < ApplicationController
  allow_unauthenticated_access

  def show
    file = StoredFile.find(params[:id])
    raise ActiveRecord::RecordNotFound unless file.visible_to?(current_user)

    response.headers["Cache-Control"] = "private, no-store" if file.letter?
    send_data file.data, type: file.content_type, disposition: "inline", filename: "#{file.kind}-#{file.id}"
  end
end
