CREATE TABLE IF NOT EXISTS employees (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_code VARCHAR(20) NOT NULL,          -- e.g. EMP-2026-0001 (year-based sequence)
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(20) NULL,
  status ENUM('draft','active','inactive','offboarded') NOT NULL DEFAULT 'draft',
  intended_role_id BIGINT UNSIGNED NULL,       -- role picked in wizard Step 4, applied to user_roles once auth exists
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL DEFAULT NULL,
  UNIQUE KEY uq_employees_code (employee_code),
  UNIQUE KEY uq_employees_email (email),
  KEY idx_employees_status (status),
  KEY idx_employees_full_name (full_name),
  CONSTRAINT fk_employees_intended_role FOREIGN KEY (intended_role_id) REFERENCES roles(id) ON DELETE SET NULL
) ENGINE=InnoDB;
