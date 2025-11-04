import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"
import { getUserById } from "@/lib/auth"
import { getAllEvaluations } from "@/lib/admin"

export async function GET(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    const userId = cookieStore.get("user_id")?.value

    if (!userId) {
      return NextResponse.json({ error: "ไม่พบข้อมูลการเข้าสู่ระบบ" }, { status: 401 })
    }

    const user = await getUserById(Number.parseInt(userId))

    if (!user || (user.user_type_id !== 3 && user.user_type_id !== 4)) {
      return NextResponse.json({ error: "ไม่มีสิทธิ์เข้าถึง" }, { status: 403 })
    }

    const evaluations = await getAllEvaluations()
    return NextResponse.json(evaluations)
  } catch (error) {
    console.error("[v0] Get evaluations error:", error)
    return NextResponse.json({ error: "เกิดข้อผิดพลาดในการดึงข้อมูลการประเมิน" }, { status: 500 })
  }
}
