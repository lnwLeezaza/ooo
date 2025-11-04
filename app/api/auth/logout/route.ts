import { NextResponse } from "next/server"
import { cookies } from "next/headers"

export async function POST() {
  try {
    const cookieStore = await cookies()
    cookieStore.delete("user_id")

    return NextResponse.json({ message: "ออกจากระบบสำเร็จ" })
  } catch (error) {
    console.error("[v0] Logout error:", error)
    return NextResponse.json({ error: "เกิดข้อผิดพลาดในการออกจากระบบ" }, { status: 500 })
  }
}
