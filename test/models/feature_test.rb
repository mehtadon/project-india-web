require "test_helper"

class FeatureTest < ActiveSupport::TestCase
  teardown { ENV.delete("FEATURE_SOMETHING_NEW") }

  test "a feature is on unless something turns it off" do
    assert Feature.enabled?(:something_new)
    assert_not Feature.disabled?(:something_new)
  end

  test "the environment turns a feature off or on" do
    ENV["FEATURE_SOMETHING_NEW"] = "off"
    assert Feature.disabled?(:something_new)

    ENV["FEATURE_SOMETHING_NEW"] = "on"
    assert Feature.enabled?(:something_new)
  end
end
