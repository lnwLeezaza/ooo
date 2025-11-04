import { redirect } from "next/navigation"
import { cookies } from "next/headers"
import { getUserById } from "@/lib/auth"
import { query } from "@/lib/db"
import DashboardClient from "./dashboard-client"

interface DashboardStats {
  totalEvaluations: number
  pendingEvaluations: number
  completedEvaluations: number
  averageScore: number
}

async function getDashboardStats(userId: number, userTypeId: number): Promise<DashboardStats> {
  try {
    // สถิติการประเมินที่ผู้ใช้เป็นผู้ถูกประเมิน
    const evaluatedStats: any[] = await query(
      `SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN status = 'submitted' OR status = 'reviewed' THEN 1 ELSE 0 END) as completed,
        SUM(CASE WHEN status = 'draft' THEN 1 ELSE 0 END) as pending,
        AVG(CASE WHEN total_score IS NOT NULL THEN total_score ELSE 0 END) as avg_score
      FROM evaluations 
      WHERE evaluated_user_id = ?`,
      [userId],
    )

    // ถ้าเป็น manager หรือ HR ให้ดูสถิติการประเมินที่ตนเองทำด้วย
    if (userTypeId === 2 || userTypeId === 3 || userTypeId === 4) {
      const evaluatorStats: any[] = await query(
        `SELECT 
          COUNT(*) as total,
          SUM(CASE WHEN status = 'submitted' OR status = 'reviewed' THEN 1 ELSE 0 END) as completed,
          SUM(CASE WHEN status = 'draft' THEN 1 ELSE 0 END) as pending
        FROM evaluations 
        WHERE evaluator_id = ?`,
        [userId],
      )

      return {
        totalEvaluations: (evaluatedStats[0]?.total || 0) + (evaluatorStats[0]?.total || 0),
        completedEvaluations: (evaluatedStats[0]?.completed || 0) + (evaluatorStats[0]?.completed || 0),
        pendingEvaluations: (evaluatedStats[0]?.pending || 0) + (evaluatorStats[0]?.pending || 0),
        averageScore: evaluatedStats[0]?.avg_score || 0,
      }
    }

    return {
      totalEvaluations: evaluatedStats[0]?.total || 0,
      completedEvaluations: evaluatedStats[0]?.completed || 0,
      pendingEvaluations: evaluatedStats[0]?.pending || 0,
      averageScore: evaluatedStats[0]?.avg_score || 0,
    }
  } catch (error) {
    console.error("[v0] Error fetching dashboard stats:", error)
    return {
      totalEvaluations: 0,
      completedEvaluations: 0,
      pendingEvaluations: 0,
      averageScore: 0,
    }
  }
}

async function getRecentEvaluations(userId: number, userTypeId: number) {
  try {
    // ถ้าเป็น manager, HR, หรือ admin ให้ดูการประเมินที่ตนเองทำ
    if (userTypeId === 2 || userTypeId === 3 || userTypeId === 4) {
      return await query(
        `SELECT 
          e.id, e.status, e.submitted_at, e.total_score,
          ef.form_name,
          u.first_name, u.last_name, u.position
        FROM evaluations e
        JOIN evaluation_forms ef ON e.form_id = ef.id
        JOIN users u ON e.evaluated_user_id = u.id
        WHERE e.evaluator_id = ?
        ORDER BY e.created_at DESC
        LIMIT 5`,
        [userId],
      )
    }

    // ถ้าเป็นพนักงานทั่วไป ให้ดูการประเมินที่ตนเองถูกประเมิน
    return await query(
      `SELECT 
        e.id, e.status, e.submitted_at, e.total_score,
        ef.form_name,
        u.first_name as evaluator_first_name, u.last_name as evaluator_last_name
      FROM evaluations e
      JOIN evaluation_forms ef ON e.form_id = ef.id
      JOIN users u ON e.evaluator_id = u.id
      WHERE e.evaluated_user_id = ?
      ORDER BY e.created_at DESC
      LIMIT 5`,
      [userId],
    )
  } catch (error) {
    console.error("[v0] Error fetching recent evaluations:", error)
    return []
  }
}

export default async function DashboardPage() {
  const cookieStore = await cookies()
  const userId = cookieStore.get("user_id")?.value

  if (!userId) {
    redirect("/login")
  }

  const user = await getUserById(Number.parseInt(userId))

  if (!user) {
    redirect("/login")
  }

  const stats = await getDashboardStats(user.id, user.user_type_id)
  const recentEvaluations = await getRecentEvaluations(user.id, user.user_type_id)

  // ดึงชื่อประเภทผู้ใช้
  const userTypeResult: any[] = await query("SELECT type_name_th FROM user_types WHERE id = ?", [user.user_type_id])
  const userTypeName = userTypeResult[0]?.type_name_th || "ผู้ใช้"

  return <DashboardClient user={user} userTypeName={userTypeName} stats={stats} recentEvaluations={recentEvaluations} />
}
