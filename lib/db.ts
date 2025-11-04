import mysql from "mysql2/promise"

// สร้าง connection pool สำหรับ MySQL
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number.parseInt(process.env.DB_PORT || "3306"),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "staff_evaluation",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
})

// ฟังก์ชันทดสอบการเชื่อมต่อ
export async function testConnection() {
  try {
    const connection = await pool.getConnection()
    console.log("[v0] Database connected successfully")
    connection.release()
    return true
  } catch (error) {
    console.error("[v0] Database connection failed:", error)
    return false
  }
}

// ฟังก์ชัน query ที่ใช้งานง่าย
export async function query<T = any>(sql: string, params?: any[]): Promise<T> {
  try {
    const [results] = await pool.execute(sql, params)
    return results as T
  } catch (error) {
    console.error("[v0] Database query error:", error)
    throw error
  }
}

export default pool
