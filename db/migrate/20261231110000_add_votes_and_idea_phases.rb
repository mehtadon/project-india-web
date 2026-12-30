class AddVotesAndIdeaPhases < ActiveRecord::Migration[8.1]
  def change
    # Support becomes one vote per person: 1 for, -1 against.
    rename_table :supports, :votes
    add_column :votes, :value, :integer, limit: 1, null: false, default: 1

    add_column :ideas, :opposes_count, :integer, null: false, default: 0
    add_column :ideas, :phase, :string, null: false, limit: 20, default: "open"
    # An idea that's being worked on outlives its author's account.
    change_column_null :ideas, :user_id, true
    add_column :manifesto_items, :opposes_count, :integer, null: false, default: 0

    # What people tell us about where they're registered to vote. Never who they vote for.
    add_column :users, :voter_registration, :string, limit: 20

    create_table :collaborators do |t|
      t.references :idea, null: false, foreign_key: true, index: false
      t.references :user, null: false, foreign_key: true
      t.timestamps
      t.index [ :idea_id, :user_id ], unique: true
    end

    create_table :idea_steps do |t|
      t.references :idea, null: false, foreign_key: true
      t.references :user, foreign_key: { on_delete: :nullify }
      t.string :phase, null: false, limit: 20
      t.date :happened_on, null: false
      t.string :office, limit: 150
      t.string :reference_number, limit: 100
      t.text :story
      t.timestamps
    end

    # Pictures and letters are kept in the database, so they need no extra storage service
    # and private ones can't be reached by a direct link.
    create_table :stored_files do |t|
      t.references :idea, null: false, foreign_key: true
      t.references :idea_step, foreign_key: true
      t.string :kind, null: false, limit: 20
      t.string :content_type, null: false, limit: 50
      t.binary :data, null: false, limit: 16.megabytes - 1
      t.timestamps
    end
  end
end
