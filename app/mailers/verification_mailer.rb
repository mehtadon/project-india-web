class VerificationMailer < ApplicationMailer
  # A failed email must not undo a sign-up. The person can ask for the link again.
  def self.deliver_to(user)
    verify(user).deliver_later
  rescue StandardError => error
    Rails.error.report(error, handled: true)
  end

  def verify(user)
    @user = user
    @token = user.generate_token_for(:email_verification)
    mail to: user.email_address
  end
end
