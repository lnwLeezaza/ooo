import { NextResponse } from "next/server"
import { getActiveForms } from "@/lib/evaluations"

export async function GET() {
  try {
    const forms = await getActiveForms()
    return NextResponse.json(forms)
  } catch (error) {
    console.error("[v0] Get forms error:", error)
    return NextResponse.json({ error: "เกิดข้อผิดพลาดในการดึงข้อมูลแบบประเมิน" }, { status: 500 })
  }
}
