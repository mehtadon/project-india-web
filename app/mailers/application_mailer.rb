class ApplicationMailer < ActionMailer::Base
  default from: -> { ENV.fetch("MAIL_FROM", "Vote where you live <hello@localhost>") }
  layout "mailer"

  # Every email goes through here. While the email feature is off, it's logged, not sent.
  after_action :hold_unless_email_is_on

  private
    # The log names the email but not who it was for, so it holds no personal details.
    def hold_unless_email_is_on
      return if Feature.enabled?(:email)

      message.perform_deliveries = false
      Rails.logger.info "Email is off, so this email was not sent: #{self.class.name}##{action_name}"
    end
end
