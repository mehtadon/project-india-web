class CreateCoreTables < ActiveRecord::Migration[8.1]
  def change
    # State > city, town or village > area (a ward, locality or gram panchayat).
    create_table :places do |t|
      t.references :parent, foreign_key: { to_table: :places }
      t.string :kind, null: false, limit: 20
      t.string :name, null: false, limit: 100
      t.string :status, null: false, limit: 20, default: "pending"
      t.timestamps
      t.index [ :parent_id, :name ], unique: true
      t.index [ :status, :kind ]
    end

    create_table :users do |t|
      t.string :name, null: false, limit: 60
      t.string :email_address, null: false
      t.string :password_digest, null: false
      t.references :place, null: false, foreign_key: true
      t.integer :verification_level, null: false, default: 0
      t.boolean :admin, null: false, default: false
      t.timestamps
      t.index :email_address, unique: true
    end

    create_table :sessions do |t|
      t.references :user, null: false, foreign_key: true
      t.string :ip_address
      t.string :user_agent
      t.timestamps
    end

    create_table :ideas do |t|
      t.references :user, null: false, foreign_key: true
      t.references :place, null: false, foreign_key: true
      t.string :topic, null: false, limit: 30
      t.string :title, null: false, limit: 120
      t.text :concern, null: false
      t.text :solution
      t.integer :supports_count, null: false, default: 0
      t.integer :comments_count, null: false, default: 0
      t.datetime :hidden_at
      t.timestamps
      t.index [ :place_id, :supports_count ]
    end

    create_table :supports do |t|
      t.references :user, null: false, foreign_key: true, index: false
      t.references :idea, null: false, foreign_key: true
      t.timestamps
      t.index [ :user_id, :idea_id ], unique: true
    end

    create_table :comments do |t|
      t.references :user, null: false, foreign_key: true
      t.references :idea, null: false, foreign_key: true
      t.text :body, null: false
      t.datetime :hidden_at
      t.timestamps
    end

    create_table :reports do |t|
      t.references :user, null: false, foreign_key: true, index: false
      t.references :reportable, polymorphic: true, null: false
      t.timestamps
      t.index [ :user_id, :reportable_type, :reportable_id ], unique: true
    end

    create_table :help_requests do |t|
      t.string :name, null: false, limit: 60
      t.string :contact, null: false, limit: 120
      t.string :location, null: false, limit: 120
      t.string :topic, null: false, limit: 30
      t.text :message
      t.string :status, null: false, limit: 20, default: "open"
      t.datetime :consented_at, null: false
      t.timestamps
      t.index :status
    end
  end
end
