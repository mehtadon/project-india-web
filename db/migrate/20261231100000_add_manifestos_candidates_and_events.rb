class AddManifestosCandidatesAndEvents < ActiveRecord::Migration[8.1]
  def change
    # Looks after the area they live in: manifesto, candidates, events and reports.
    add_column :users, :coordinator, :boolean, null: false, default: false

    create_table :manifestos do |t|
      t.references :place, null: false, foreign_key: true
      t.references :user, foreign_key: { on_delete: :nullify }
      t.integer :ideas_count, null: false
      t.integer :residents_count, null: false
      t.timestamps
    end

    # A copy of an idea as it was when the manifesto was published, so later edits can't change it.
    create_table :manifesto_items do |t|
      t.references :manifesto, null: false, foreign_key: true
      t.references :idea, foreign_key: { on_delete: :nullify }
      t.integer :position, null: false
      t.string :topic, null: false, limit: 30
      t.string :title, null: false, limit: 120
      t.text :concern, null: false
      t.text :solution
      t.integer :supports_count, null: false
      t.string :progress, null: false, limit: 20, default: "not_started"
      t.timestamps
    end

    # A candidate without a user was added by an admin and hasn't joined.
    create_table :candidates do |t|
      t.references :place, null: false, foreign_key: true
      t.references :user, foreign_key: true
      t.string :name, null: false, limit: 60
      t.string :party, limit: 80
      t.text :statement
      t.string :status, null: false, limit: 20, default: "pending"
      t.datetime :hidden_at
      t.timestamps
      t.index [ :place_id, :status ]
    end

    create_table :candidate_answers do |t|
      t.references :candidate, null: false, foreign_key: true, index: false
      t.references :manifesto_item, null: false, foreign_key: true
      t.string :stance, null: false, limit: 20
      t.text :note
      t.timestamps
      t.index [ :candidate_id, :manifesto_item_id ], unique: true
    end

    create_table :questions do |t|
      t.references :candidate, null: false, foreign_key: true
      t.references :user, null: false, foreign_key: true
      t.text :body, null: false
      t.text :answer
      t.datetime :answered_at
      t.datetime :hidden_at
      t.timestamps
    end

    create_table :progress_updates do |t|
      t.references :manifesto_item, null: false, foreign_key: true
      t.references :user, null: false, foreign_key: true
      t.text :body, null: false
      t.string :source_url, limit: 500
      t.boolean :help_wanted, null: false, default: false
      t.string :progress, limit: 20
      t.datetime :hidden_at
      t.timestamps
    end

    create_table :events do |t|
      t.references :place, null: false, foreign_key: true
      t.references :user, null: false, foreign_key: true
      t.references :manifesto_item, foreign_key: { on_delete: :nullify }
      t.string :title, null: false, limit: 120
      t.text :description, null: false
      t.string :organiser, null: false, limit: 100
      t.string :location, null: false, limit: 200
      t.datetime :starts_at, null: false
      t.datetime :ends_at, null: false
      t.integer :capacity
      t.integer :event_signups_count, null: false, default: 0
      t.string :status, null: false, limit: 20, default: "pending"
      t.datetime :hidden_at
      t.timestamps
      t.index [ :place_id, :starts_at ]
      t.index [ :status, :starts_at ]
    end

    create_table :event_signups do |t|
      t.references :event, null: false, foreign_key: true, index: false
      t.references :user, null: false, foreign_key: true
      t.timestamps
      t.index [ :event_id, :user_id ], unique: true
    end
  end
end
