CREATE TABLE IF NOT EXISTS roles (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  description VARCHAR(255) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL DEFAULT NULL,
  UNIQUE KEY uq_roles_name (name)
) ENGINE=InnoDB;

-- Seed the four roles required by the onboarding wizard (Step 4)
INSERT INTO roles (name, description) VALUES
  ('Employee', 'Standard employee access'),
  ('Manager', 'Team/reporting manager access'),
  ('HR', 'Human Resources staff access'),
  ('Admin', 'Full system administrator access')
ON DUPLICATE KEY UPDATE name = name;
