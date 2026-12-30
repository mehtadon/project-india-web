class ApplicationController < ActionController::Base
  include Authentication
  include Props

  # Fewer people than this, and a count could reveal what one person told us.
  SMALL_GROUP = 5

  before_action :resume_session

  inertia_share do
    {
      currentUser: current_user && {
        id: current_user.id, name: current_user.name, admin: current_user.admin?,
        verified: current_user.verified?, voterRegistration: current_user.voter_registration, place: place_props(current_user.place)
      },
      flash: { notice: flash.notice, alert: flash.alert },
      pageTitle: @page_title
    }
  end

  rescue_from ActiveRecord::RecordNotFound do
    render inertia: "NotFound", status: :not_found
  end

  private
    def current_user
      Current.user
    end

    # Title, description and image used when a page is shared or found in search.
    def describe_page(title:, description: nil, image: nil)
      @page_title, @page_description, @page_image = title, description, image
    end

    def require_verified_user
      return if current_user.verified?
      redirect_back_or_to root_path, alert: t("flash.verify_first")
    end

    # Residents decide for their own area.
    def require_resident_of(place)
      redirect_back_or_to place_path(place), alert: t("flash.not_a_resident") unless current_user.place_id == place.id
    end

    # Everyone else sees an ordinary "not found" page.
    def require_manager_of(place)
      raise ActiveRecord::RecordNotFound unless current_user.manages?(place)
    end

    def find_visible_place(id)
      place = Place.kind_area.find(id)
      raise ActiveRecord::RecordNotFound unless place.visible_to?(current_user)
      place
    end

    def redirect_with_errors(path, record)
      redirect_to path, inertia: { errors: record.errors.to_hash(true).transform_values(&:first) }
    end

    def slow_down
      redirect_back_or_to root_path, alert: t("flash.slow_down")
    end

    # One page of records, plus the number of the next page if there is one.
    def paginate(scope, size: 20)
      page = params[:page].to_i.clamp(1, 1000)
      records = scope.limit(size + 1).offset((page - 1) * size).to_a
      [ records.first(size), { page: page, next: (page + 1 if records.size > size) } ]
    end
end
