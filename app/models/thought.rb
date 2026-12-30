# A blog post kept as a markdown file in content/thoughts. The file name is its web address.
class Thought
  DIRECTORY = Rails.root.join("content/thoughts")
  FRONT_MATTER = /\A---\r?\n(.*?)\r?\n---\r?\n(.*)\z/m

  attr_reader :slug, :title, :description, :image, :date, :content

  class << self
    def all
      return load_all if Rails.env.development?
      @all ||= load_all
    end

    def find(slug)
      all.find { |thought| thought.slug == slug } || raise(ActiveRecord::RecordNotFound)
    end

    private
      def load_all
        DIRECTORY.glob("*.md").map { |path| new(path) }.sort_by(&:date).reverse
      end
  end

  def initialize(path)
    front_matter, @content = path.read.match(FRONT_MATTER)&.captures
    raise "#{path} needs a title and date between --- lines at the top" unless front_matter

    attributes = YAML.safe_load(front_matter, permitted_classes: [ Date ])
    @slug = path.basename(".md").to_s
    @title, @date = attributes.fetch("title"), attributes.fetch("date")
    @description, @image = attributes["description"].to_s, attributes["image"].presence
  end

  def summary
    { slug:, title:, description:, image:, date: date.iso8601 }
  end
end
