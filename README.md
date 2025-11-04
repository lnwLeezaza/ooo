# ระบบประเมินบุคลากร (Staff Evaluation System)

ระบบประเมินผลการปฏิบัติงานของบุคลากรที่ใช้ Node.js (Next.js) และ MySQL

## การติดตั้ง

### 1. ติดตั้ง XAMPP
- ดาวน์โหลดและติดตั้ง XAMPP จาก https://www.apachefriends.org/
- เปิด XAMPP Control Panel และเริ่ม Apache และ MySQL

### 2. สร้างฐานข้อมูล
1. เปิด phpMyAdmin (http://localhost/phpmyadmin)
2. คัดลอกโค้ดจากไฟล์ `scripts/01-create-database.sql` และรันใน SQL tab
3. คัดลอกโค้ดจากไฟล์ `scripts/02-seed-data.sql` และรันใน SQL tab

### 3. ตั้งค่า Environment Variables
1. คัดลอกไฟล์ `.env.example` เป็น `.env`
2. แก้ไขค่าในไฟล์ `.env` ตามการตั้งค่า MySQL ของคุณ

### 4. ติดตั้ง Dependencies และรันโปรเจค
\`\`\`bash
npm install
npm run dev
\`\`\`

เปิดเบราว์เซอร์ที่ http://localhost:3000

## ประเภทผู้ใช้

1. **พนักงาน (Employee)** - พนักงานทั่วไป สามารถรับการประเมินและประเมินตนเอง
2. **ผู้จัดการ (Manager)** - ผู้จัดการแผนก สามารถประเมินพนักงานในทีม
3. **ฝ่าย HR** - เจ้าหน้าที่ HR สามารถดูรายงานและจัดการแบบประเมิน
4. **ผู้ดูแลระบบ (Admin)** - ผู้ดูแลระบบทั้งหมด

## ข้อมูลเข้าสู่ระบบตัวอย่าง

- Admin: admin@company.com / password123
- HR: hr@company.com / password123
- Manager: manager@company.com / password123
- Employee: employee@company.com / password123

## โครงสร้างฐานข้อมูล

- `user_types` - ประเภทผู้ใช้
- `users` - ข้อมูลผู้ใช้
- `evaluation_forms` - แบบประเมิน
- `evaluation_questions` - คำถามในแบบประเมิน
- `question_options` - ตัวเลือกคำตอบ
- `evaluations` - การประเมิน
- `evaluation_answers` - คำตอบในการประเมิน
- `evaluation_comments` - ความคิดเห็น
