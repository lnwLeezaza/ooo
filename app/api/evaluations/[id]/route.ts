import { type NextRequest, NextResponse } from "next/server"
import { getEvaluationById, getFormQuestions, getEvaluationAnswers } from "@/lib/evaluations"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const evaluation = await getEvaluationById(Number.parseInt(id))

    if (!evaluation) {
      return NextResponse.json({ error: "ไม่พบการประเมิน" }, { status: 404 })
    }

    const questions = await getFormQuestions(evaluation.form_id)
    const answers = await getEvaluationAnswers(Number.parseInt(id))

    return NextResponse.json({
      evaluation,
      questions,
      answers,
    })
  } catch (error) {
    console.error("[v0] Get evaluation error:", error)
    return NextResponse.json({ error: "เกิดข้อผิดพลาดในการดึงข้อมูลการประเมิน" }, { status: 500 })
  }
}
