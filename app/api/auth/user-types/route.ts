import { NextResponse } from "next/server"
import { getUserTypes } from "@/lib/auth"

export async function GET() {
  try {
    const userTypes = await getUserTypes()
    return NextResponse.json(userTypes)
  } catch (error) {
    console.error("[v0] Get user types error:", error)
    return NextResponse.json({ error: "เกิดข้อผิดพลาดในการดึงข้อมูลประเภทผู้ใช้" }, { status: 500 })
  }
}
