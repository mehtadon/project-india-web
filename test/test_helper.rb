ENV["RAILS_ENV"] ||= "test"
require_relative "../config/environment"
require "rails/test_help"
require_relative "test_helpers/sample_data"

# Build the front end once, before the tests split into processes that would all try to build it.
abort "The front end doesn't build. Run bin/vite build --mode=test to see why." unless ViteRuby.instance.builder.build

module ActiveSupport
  class TestCase
    # Run tests in parallel with specified workers
    parallelize(workers: :number_of_processors)

    include SampleData

    # Add more helper methods to be used by all tests here...
  end
end
