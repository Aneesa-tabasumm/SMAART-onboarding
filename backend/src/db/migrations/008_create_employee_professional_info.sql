CREATE TABLE IF NOT EXISTS employee_professional_info (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_id BIGINT UNSIGNED NOT NULL,
  department_id BIGINT UNSIGNED NULL,
  designation VARCHAR(100) NULL,
  reporting_manager_id BIGINT UNSIGNED NULL,   -- self-referential FK -> employees.id
  joining_date DATE NULL,
  employment_type ENUM('full_time','part_time','contract','intern') NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL DEFAULT NULL,
  UNIQUE KEY uq_professional_employee (employee_id),
  KEY idx_professional_department (department_id),
  KEY idx_professional_manager (reporting_manager_id),
  CONSTRAINT fk_professional_employee FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
  CONSTRAINT fk_professional_department FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL,
  CONSTRAINT fk_professional_manager FOREIGN KEY (reporting_manager_id) REFERENCES employees(id) ON DELETE SET NULL
) ENGINE=InnoDB;
