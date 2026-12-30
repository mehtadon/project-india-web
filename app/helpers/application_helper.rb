module ApplicationHelper
  SITE_NAME = "Vote where you live"

  def full_page_title
    [ @page_title, SITE_NAME ].compact.uniq.join(" | ")
  end

  # Link previews need a complete web address.
  def share_image_url
    URI.join(request.base_url, @page_image || "/thoughts/are_you_asking_right.jpg").to_s
  end
end
