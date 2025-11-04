import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"
import { getUserById } from "@/lib/auth"
import { getAllForms, createForm } from "@/lib/admin"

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

    const forms = await getAllForms()
    return NextResponse.json(forms)
  } catch (error) {
    console.error("[v0] Get forms error:", error)
    return NextResponse.json({ error: "เกิดข้อผิดพลาดในการดึงข้อมูลแบบประเมิน" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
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

    const body = await request.json()
    const { form_name, description } = body

    if (!form_name) {
      return NextResponse.json({ error: "กรุณาระบุชื่อแบบประเมิน" }, { status: 400 })
    }

    const formId = await createForm({
      form_name,
      description,
      created_by: user.id,
    })

    return NextResponse.json({ formId }, { status: 201 })
  } catch (error) {
    console.error("[v0] Create form error:", error)
    return NextResponse.json({ error: "เกิดข้อผิดพลาดในการสร้างแบบประเมิน" }, { status: 500 })
  }
}
