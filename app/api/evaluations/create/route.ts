import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"
import { createEvaluation } from "@/lib/evaluations"

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    const userId = cookieStore.get("user_id")?.value

    if (!userId) {
      return NextResponse.json({ error: "ไม่พบข้อมูลการเข้าสู่ระบบ" }, { status: 401 })
    }

    const body = await request.json()
    const { form_id, evaluated_user_id, evaluation_period } = body

    if (!form_id || !evaluated_user_id) {
      return NextResponse.json({ error: "กรุณาระบุแบบประเมินและผู้ถูกประเมิน" }, { status: 400 })
    }

    const evaluationId = await createEvaluation({
      form_id: Number.parseInt(form_id),
      evaluator_id: Number.parseInt(userId),
      evaluated_user_id: Number.parseInt(evaluated_user_id),
      evaluation_period,
    })

    return NextResponse.json({ evaluationId }, { status: 201 })
  } catch (error) {
    console.error("[v0] Create evaluation error:", error)
    return NextResponse.json({ error: "เกิดข้อผิดพลาดในการสร้างการประเมิน" }, { status: 500 })
  }
}
