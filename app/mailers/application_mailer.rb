class ApplicationMailer < ActionMailer::Base
  default from: -> { ENV.fetch("MAIL_FROM", "Vote where you live <hello@localhost>") }
  layout "mailer"
end
