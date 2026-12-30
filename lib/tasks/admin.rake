namespace :admin do
  desc "Make an existing account an admin: bin/rails admin:grant EMAIL=you@example.com"
  task grant: :environment do
    user = User.find_by!(email_address: ENV.fetch("EMAIL"))
    user.update!(admin: true)
    puts "#{user.email_address} is now an admin."
  end
end
