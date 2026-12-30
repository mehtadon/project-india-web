require "test_helper"

class ManifestosTest < ActionDispatch::IntegrationTest
  include ActiveJob::TestHelper

  setup do
    ActionMailer::Base.deliveries.clear
    @area = create_area
    @coordinator = create_user(place: @area, coordinator: true)
    @residents = Array.new(3) { create_user(place: @area) }
    @popular = create_idea(@residents[0], title: "Popular")
    @other = create_idea(@residents[1], title: "Other")
    @unsupported = create_idea(@residents[2], title: "Unsupported")
    @residents.each { |resident| @popular.supports.create!(user: resident) }
    @other.supports.create!(user: @residents[0])
  end

  test "an area without a manifesto still has a page" do
    get place_manifesto_path(@area)
    assert_response :success
    assert_nil props["manifesto"]
  end

  test "a coordinator publishes supported ideas, ordered by support" do
    log_in @coordinator
    post place_manifesto_path(@area), params: { idea_ids: [ @unsupported.id, @other.id, @popular.id ] }
    get place_manifesto_path(@area)
    assert_equal %w[Popular Other], props["manifesto"]["items"].map { |item| item["title"] }
    assert props["manages"]
  end

  test "a manifesto needs at least one point" do
    log_in @coordinator
    post place_manifesto_path(@area), params: { idea_ids: [] }
    assert_equal 0, Manifesto.count
  end

  test "residents and coordinators of other areas can't publish or manage" do
    [ @residents[0], create_user(place: create_area(name: "Hill Side"), coordinator: true) ].each do |user|
      log_in user
      post place_manifesto_path(@area), params: { idea_ids: [ @popular.id ] }
      assert_response :not_found
      get place_management_path(@area)
      assert_response :not_found
    end
    assert_equal 0, Manifesto.count
  end

  test "published points keep their words when the idea changes or goes" do
    manifesto = Manifesto.publish!(place: @area, user: @coordinator, idea_ids: [ @popular.id ])
    @popular.destroy!
    get manifesto_item_path(manifesto.items.first)
    assert_response :success
    assert_equal "Popular", props["item"]["title"]
    assert_nil props["item"]["ideaId"]
  end

  test "a new version keeps the status and the updates of the same idea" do
    old = Manifesto.publish!(place: @area, user: @coordinator, idea_ids: [ @popular.id ]).items.first
    old.updates.create!(user: @coordinator, body: "Work began", progress: "in_progress")
    new = Manifesto.publish!(place: @area, user: @coordinator, idea_ids: [ @popular.id, @other.id ]).items.first
    get manifesto_item_path(new)
    assert_equal "in_progress", props["item"]["progress"]
    assert_equal [ "Work began" ], props["updates"].map { |update| update["body"] }
    get place_manifesto_path(@area)
    assert_equal 2, props["versions"].size
  end

  test "a manifesto can be withdrawn only before anyone responds" do
    manifesto = Manifesto.publish!(place: @area, user: @coordinator, idea_ids: [ @popular.id ])
    log_in @coordinator
    update = manifesto.items.first.updates.create!(user: @residents[0], body: "Seen")
    delete manifesto_path(manifesto)
    assert Manifesto.exists?(manifesto.id)
    update.destroy!
    delete manifesto_path(manifesto)
    assert_not Manifesto.exists?(manifesto.id)
  end

  test "residents post updates but only coordinators change the status" do
    item = Manifesto.publish!(place: @area, user: @coordinator, idea_ids: [ @popular.id ]).items.first
    log_in @residents[0]
    post manifesto_item_progress_updates_path(item), params: { body: "Digging started", progress: "done", source_url: "https://example.com/news" }
    assert_equal "not_started", item.reload.progress
    assert_nil item.updates.sole.progress

    log_in @coordinator
    post manifesto_item_progress_updates_path(item), params: { body: "Confirmed", progress: "in_progress" }
    assert_equal "in_progress", item.reload.progress
  end

  test "updates refuse outsiders and links that aren't web addresses" do
    item = Manifesto.publish!(place: @area, user: @coordinator, idea_ids: [ @popular.id ]).items.first
    log_in create_user(place: create_area(name: "Hill Side"))
    post manifesto_item_progress_updates_path(item), params: { body: "Hello" }
    log_in @residents[0]
    [ "javascript:alert(1)", "https://ok.example\njavascript:alert(1)" ].each do |url|
      post manifesto_item_progress_updates_path(item), params: { body: "Hello", source_url: url }
    end
    assert_equal 0, ProgressUpdate.count
  end

  test "areas waiting for approval stay private" do
    pending = create_area(name: "New Ward", status: "pending")
    manifesto = create_manifesto(pending)
    [ place_manifesto_path(pending), place_candidates_path(pending), place_events_path(pending), manifesto_path(manifesto), manifesto_item_path(manifesto.items.first) ].each do |path|
      get path
      assert_response :not_found, path
    end
  end
end
