-- สร้างฐานข้อมูลสำหรับระบบประเมินบุคลากร
CREATE DATABASE IF NOT EXISTS staff_evaluation CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE staff_evaluation;

-- ตารางประเภทผู้ใช้
CREATE TABLE IF NOT EXISTS user_types (
  id INT PRIMARY KEY AUTO_INCREMENT,
  type_name VARCHAR(50) NOT NULL UNIQUE,
  type_name_th VARCHAR(100) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ตารางผู้ใช้
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  user_type_id INT NOT NULL,
  department VARCHAR(100),
  position VARCHAR(100),
  phone VARCHAR(20),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_type_id) REFERENCES user_types(id)
);

-- ตารางแบบประเมิน
CREATE TABLE IF NOT EXISTS evaluation_forms (
  id INT PRIMARY KEY AUTO_INCREMENT,
  form_name VARCHAR(200) NOT NULL,
  description TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id)
);

-- ตารางคำถามในแบบประเมิน
CREATE TABLE IF NOT EXISTS evaluation_questions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  form_id INT NOT NULL,
  question_text TEXT NOT NULL,
  question_type ENUM('rating', 'text', 'multiple_choice') NOT NULL,
  question_order INT NOT NULL,
  is_required BOOLEAN DEFAULT TRUE,
  max_score INT DEFAULT 5,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (form_id) REFERENCES evaluation_forms(id) ON DELETE CASCADE
);

-- ตารางตัวเลือกสำหรับคำถามแบบเลือกตอบ
CREATE TABLE IF NOT EXISTS question_options (
  id INT PRIMARY KEY AUTO_INCREMENT,
  question_id INT NOT NULL,
  option_text VARCHAR(255) NOT NULL,
  option_value INT NOT NULL,
  option_order INT NOT NULL,
  FOREIGN KEY (question_id) REFERENCES evaluation_questions(id) ON DELETE CASCADE
);

-- ตารางการประเมิน
CREATE TABLE IF NOT EXISTS evaluations (
  id INT PRIMARY KEY AUTO_INCREMENT,
  form_id INT NOT NULL,
  evaluator_id INT NOT NULL,
  evaluated_user_id INT NOT NULL,
  evaluation_period VARCHAR(50),
  status ENUM('draft', 'submitted', 'reviewed') DEFAULT 'draft',
  total_score DECIMAL(5,2),
  submitted_at TIMESTAMP NULL,
  reviewed_at TIMESTAMP NULL,
  reviewed_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (form_id) REFERENCES evaluation_forms(id),
  FOREIGN KEY (evaluator_id) REFERENCES users(id),
  FOREIGN KEY (evaluated_user_id) REFERENCES users(id),
  FOREIGN KEY (reviewed_by) REFERENCES users(id)
);

-- ตารางคำตอบในการประเมิน
CREATE TABLE IF NOT EXISTS evaluation_answers (
  id INT PRIMARY KEY AUTO_INCREMENT,
  evaluation_id INT NOT NULL,
  question_id INT NOT NULL,
  answer_value INT,
  answer_text TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (evaluation_id) REFERENCES evaluations(id) ON DELETE CASCADE,
  FOREIGN KEY (question_id) REFERENCES evaluation_questions(id)
);

-- ตารางความคิดเห็นและข้อเสนอแนะ
CREATE TABLE IF NOT EXISTS evaluation_comments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  evaluation_id INT NOT NULL,
  comment_text TEXT NOT NULL,
  comment_by INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (evaluation_id) REFERENCES evaluations(id) ON DELETE CASCADE,
  FOREIGN KEY (comment_by) REFERENCES users(id)
);

-- สร้าง indexes เพื่อเพิ่มประสิทธิภาพ
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_type ON users(user_type_id);
CREATE INDEX idx_evaluations_evaluator ON evaluations(evaluator_id);
CREATE INDEX idx_evaluations_evaluated ON evaluations(evaluated_user_id);
CREATE INDEX idx_evaluations_status ON evaluations(status);
