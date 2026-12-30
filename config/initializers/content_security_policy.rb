# Limits what the browser may load. Development is left open for Vite's live reload.
if Rails.env.production?
  Rails.application.configure do
    config.content_security_policy do |policy|
      policy.default_src :self
      policy.img_src     :self, :https, :data
      policy.object_src  :none
      policy.script_src  :self
      policy.style_src   :self, :unsafe_inline
      policy.base_uri    :self
      policy.form_action :self
      policy.frame_ancestors :none
    end

    config.content_security_policy_nonce_generator = ->(_request) { SecureRandom.base64(16) }
    config.content_security_policy_nonce_directives = %w[script-src]
  end
end
