# Short emails about something that happened to a person's candidate page or event.
class NoticeMailer < ApplicationMailer
  # Takes plain values because the record may be deleted before the email goes out.
  # A failed email must not undo the decision it's about.
  def self.notify(kind, user, record)
    title = record.is_a?(Event) ? record.title : record.place.name
    notice(kind.to_s, user.email_address, user.name, title, record.id).deliver_later
  rescue StandardError => error
    Rails.error.report(error, handled: true)
  end

  def notice(kind, email, name, title, id)
    @name = name
    @body = t("notice_mailer.#{kind}.body", title: title)
    @url = { "candidate_approved" => :candidate_url, "event_approved" => :event_url }[kind]&.then { |url| public_send(url, id) }
    mail to: email, subject: t("notice_mailer.#{kind}.subject", title: title)
  end
end
