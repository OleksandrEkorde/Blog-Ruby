class Post < ApplicationRecord
  validates :title, :category, :short_description, :full_text, presence: true
end
