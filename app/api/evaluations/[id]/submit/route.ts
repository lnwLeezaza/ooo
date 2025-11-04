import { type NextRequest, NextResponse } from "next/server"
import { submitEvaluation } from "@/lib/evaluations"

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    await submitEvaluation(Number.parseInt(id))

    return NextResponse.json({ message: "ส่งการประเมินสำเร็จ" })
  } catch (error) {
    console.error("[v0] Submit evaluation error:", error)
    return NextResponse.json({ error: "เกิดข้อผิดพลาดในการส่งการประเมิน" }, { status: 500 })
  }
}
