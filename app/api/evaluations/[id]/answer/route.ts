import { type NextRequest, NextResponse } from "next/server"
import { saveAnswer } from "@/lib/evaluations"

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()
    const { question_id, answer_value, answer_text } = body

    await saveAnswer({
      evaluation_id: Number.parseInt(id),
      question_id: Number.parseInt(question_id),
      answer_value,
      answer_text,
    })

    return NextResponse.json({ message: "บันทึกคำตอบสำเร็จ" })
  } catch (error) {
    console.error("[v0] Save answer error:", error)
    return NextResponse.json({ error: "เกิดข้อผิดพลาดในการบันทึกคำตอบ" }, { status: 500 })
  }
}
