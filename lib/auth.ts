import bcrypt from "bcryptjs"
import { query } from "./db"

export interface User {
  id: number
  email: string
  first_name: string
  last_name: string
  user_type_id: number
  department: string | null
  position: string | null
  phone: string | null
  is_active: boolean
}

export interface UserType {
  id: number
  type_name: string
  type_name_th: string
  description: string | null
}

// ฟังก์ชันสำหรับเข้ารหัสรหัสผ่าน
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10)
}

// ฟังก์ชันสำหรับตรวจสอบรหัสผ่าน
export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

// ฟังก์ชันสำหรับดึงข้อมูลประเภทผู้ใช้ทั้งหมด
export async function getUserTypes(): Promise<UserType[]> {
  const sql = "SELECT * FROM user_types ORDER BY id"
  return query<UserType[]>(sql)
}

// ฟังก์ชันสำหรับสร้างผู้ใช้ใหม่
export async function createUser(data: {
  email: string
  password: string
  first_name: string
  last_name: string
  user_type_id: number
  department?: string
  position?: string
  phone?: string
}): Promise<number> {
  const hashedPassword = await hashPassword(data.password)

  const sql = `
    INSERT INTO users (email, password, first_name, last_name, user_type_id, department, position, phone)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `

  const result: any = await query(sql, [
    data.email,
    hashedPassword,
    data.first_name,
    data.last_name,
    data.user_type_id,
    data.department || null,
    data.position || null,
    data.phone || null,
  ])

  return result.insertId
}

// ฟังก์ชันสำหรับตรวจสอบว่าอีเมลมีอยู่แล้วหรือไม่
export async function checkEmailExists(email: string): Promise<boolean> {
  const sql = "SELECT id FROM users WHERE email = ?"
  const result: any[] = await query(sql, [email])
  return result.length > 0
}

// ฟังก์ชันสำหรับเข้าสู่ระบบ
export async function authenticateUser(email: string, password: string): Promise<User | null> {
  const sql = `
    SELECT id, email, password, first_name, last_name, user_type_id, 
           department, position, phone, is_active
    FROM users 
    WHERE email = ? AND is_active = TRUE
  `

  const result: any[] = await query(sql, [email])

  if (result.length === 0) {
    return null
  }

  const user = result[0]
  const isValidPassword = await verifyPassword(password, user.password)

  if (!isValidPassword) {
    return null
  }

  // ลบ password ออกจาก object ก่อน return
  const { password: _, ...userWithoutPassword } = user
  return userWithoutPassword
}

// ฟังก์ชันสำหรับดึงข้อมูลผู้ใช้ตาม ID
export async function getUserById(id: number): Promise<User | null> {
  const sql = `
    SELECT id, email, first_name, last_name, user_type_id, 
           department, position, phone, is_active
    FROM users 
    WHERE id = ?
  `

  const result: any[] = await query(sql, [id])
  return result.length > 0 ? result[0] : null
}
