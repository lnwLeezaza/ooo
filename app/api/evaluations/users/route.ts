import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"
import { getEvaluableUsers } from "@/lib/evaluations"

export async function GET(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    const userId = cookieStore.get("user_id")?.value

    if (!userId) {
      return NextResponse.json({ error: "ไม่พบข้อมูลการเข้าสู่ระบบ" }, { status: 401 })
    }

    const users = await getEvaluableUsers(Number.parseInt(userId))
    return NextResponse.json(users)
  } catch (error) {
    console.error("[v0] Get users error:", error)
    return NextResponse.json({ error: "เกิดข้อผิดพลาดในการดึงข้อมูลผู้ใช้" }, { status: 500 })
  }
}
