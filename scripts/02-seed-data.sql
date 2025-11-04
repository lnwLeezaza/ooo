-- เพิ่มข้อมูลประเภทผู้ใช้
USE staff_evaluation;

INSERT INTO user_types (type_name, type_name_th, description) VALUES
('employee', 'พนักงาน', 'พนักงานทั่วไป'),
('manager', 'ผู้จัดการ', 'ผู้จัดการแผนก'),
('hr', 'ฝ่ายทรัพยากรบุคคล', 'เจ้าหน้าที่ HR'),
('admin', 'ผู้ดูแลระบบ', 'ผู้ดูแลระบบทั้งหมด');

-- เพิ่มผู้ใช้ตัวอย่าง (รหัสผ่าน: password123 - ควรเข้ารหัสด้วย bcrypt ในการใช้งานจริง)
INSERT INTO users (email, password, first_name, last_name, user_type_id, department, position) VALUES
('admin@company.com', '$2b$10$rKvVLZ8xqJZxqJZxqJZxqO7Z8xqJZxqJZxqJZxqJZxqJZxqJZxqJZ', 'ผู้ดูแล', 'ระบบ', 4, 'IT', 'System Administrator'),
('hr@company.com', '$2b$10$rKvVLZ8xqJZxqJZxqJZxqO7Z8xqJZxqJZxqJZxqJZxqJZxqJZxqJZ', 'สมหญิง', 'ใจดี', 3, 'HR', 'HR Manager'),
('manager@company.com', '$2b$10$rKvVLZ8xqJZxqJZxqJZxqO7Z8xqJZxqJZxqJZxqJZxqJZxqJZxqJZ', 'สมชาย', 'รักงาน', 2, 'Sales', 'Sales Manager'),
('employee@company.com', '$2b$10$rKvVLZ8xqJZxqJZxqJZxqO7Z8xqJZxqJZxqJZxqJZxqJZxqJZxqJZ', 'สมศรี', 'ขยัน', 1, 'Sales', 'Sales Executive');

-- เพิ่มแบบประเมินตัวอย่าง
INSERT INTO evaluation_forms (form_name, description, created_by) VALUES
('แบบประเมินผลการปฏิบัติงานประจำปี', 'แบบประเมินผลการปฏิบัติงานของพนักงานประจำปี', 1),
('แบบประเมิน 360 องศา', 'แบบประเมินจากหลายมุมมอง (ตนเอง, เพื่อนร่วมงาน, ผู้บังคับบัญชา)', 1);

-- เพิ่มคำถามในแบบประเมิน
INSERT INTO evaluation_questions (form_id, question_text, question_type, question_order, max_score) VALUES
(1, 'ความรับผิดชอบต่อหน้าที่', 'rating', 1, 5),
(1, 'การทำงานเป็นทีม', 'rating', 2, 5),
(1, 'ความคิดสร้างสรรค์และนวัตกรรม', 'rating', 3, 5),
(1, 'การแก้ปัญหาและตัดสินใจ', 'rating', 4, 5),
(1, 'ความตรงต่อเวลา', 'rating', 5, 5),
(1, 'ข้อเสนอแนะเพิ่มเติม', 'text', 6, 0);

INSERT INTO evaluation_questions (form_id, question_text, question_type, question_order, max_score) VALUES
(2, 'ทักษะการสื่อสาร', 'rating', 1, 5),
(2, 'ภาวะผู้นำ', 'rating', 2, 5),
(2, 'การให้ความร่วมมือ', 'rating', 3, 5),
(2, 'ความเป็นมืออาชีพ', 'rating', 4, 5);
