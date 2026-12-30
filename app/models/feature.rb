# Switches for features, set in code. A feature is on unless config/features.yml turns it off
# for this environment. FEATURE_<NAME>=on or off in the environment overrides the file, for
# example to differ between Vercel's Production and Preview, which both run as production.
#
#   Feature.enabled?(:email)
module Feature
  extend self

  def enabled?(name)
    override = ENV["FEATURE_#{name.to_s.upcase}"]
    return ActiveModel::Type::Boolean.new.cast(override) if override.present?

    settings.fetch(name.to_s, true)
  end

  def disabled?(name)
    !enabled?(name)
  end

  private
    def settings
      @settings ||= Rails.application.config_for(:features).to_h.transform_keys(&:to_s)
    end
end
