import { type NextRequest, NextResponse } from "next/server"
import { createUser, checkEmailExists } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password, first_name, last_name, user_type_id, department, position, phone } = body

    // ตรวจสอบข้อมูลที่จำเป็น
    if (!email || !password || !first_name || !last_name || !user_type_id) {
      return NextResponse.json({ error: "กรุณากรอกข้อมูลให้ครบถ้วน" }, { status: 400 })
    }

    // ตรวจสอบรูปแบบอีเมล
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "รูปแบบอีเมลไม่ถูกต้อง" }, { status: 400 })
    }

    // ตรวจสอบความยาวรหัสผ่าน
    if (password.length < 6) {
      return NextResponse.json({ error: "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร" }, { status: 400 })
    }

    // ตรวจสอบว่าอีเมลมีอยู่แล้วหรือไม่
    const emailExists = await checkEmailExists(email)
    if (emailExists) {
      return NextResponse.json({ error: "อีเมลนี้ถูกใช้งานแล้ว" }, { status: 409 })
    }

    // สร้างผู้ใช้ใหม่
    const userId = await createUser({
      email,
      password,
      first_name,
      last_name,
      user_type_id: Number.parseInt(user_type_id),
      department,
      position,
      phone,
    })

    return NextResponse.json(
      {
        message: "สมัครสมาชิกสำเร็จ",
        userId,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] Registration error:", error)
    return NextResponse.json({ error: "เกิดข้อผิดพลาดในการสมัครสมาชิก" }, { status: 500 })
  }
}
