class AdminUser < ApplicationRecord
  devise :database_authenticatable, :rememberable, :validatable, :lockable, :timeoutable

  validate :only_one_admin, on: :create

  def self.ransackable_attributes(_auth_object = nil)
    %w[email created_at]
  end

  private

  def only_one_admin
    errors.add(:base, :only_one_admin) if AdminUser.exists?
  end
end
