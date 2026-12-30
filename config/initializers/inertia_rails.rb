InertiaRails.configure do |config|
  # Open pages reload themselves after a deploy that changed the built files.
  manifest = Rails.root.join("public/vite/.vite/manifest.json")
  config.version = Digest::SHA256.file(manifest).hexdigest if Rails.env.production? && manifest.exist?
  config.always_include_errors_hash = true
  config.use_script_element_for_initial_page = true
end
