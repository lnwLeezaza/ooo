import { query } from "./db"

// ดึงสถิติทั้งหมดของระบบ
export async function getSystemStats() {
  try {
    const [userStats]: any[] = await query("SELECT COUNT(*) as total_users FROM users WHERE is_active = TRUE")

    const [evaluationStats]: any[] = await query(
      `SELECT 
        COUNT(*) as total_evaluations,
        SUM(CASE WHEN status = 'draft' THEN 1 ELSE 0 END) as draft_count,
        SUM(CASE WHEN status = 'submitted' THEN 1 ELSE 0 END) as submitted_count,
        SUM(CASE WHEN status = 'reviewed' THEN 1 ELSE 0 END) as reviewed_count
      FROM evaluations`,
    )

    const [formStats]: any[] = await query(
      "SELECT COUNT(*) as total_forms FROM evaluation_forms WHERE is_active = TRUE",
    )

    const [avgScore]: any[] = await query(
      "SELECT AVG(total_score) as avg_score FROM evaluations WHERE total_score IS NOT NULL",
    )

    return {
      totalUsers: userStats[0]?.total_users || 0,
      totalEvaluations: evaluationStats[0]?.total_evaluations || 0,
      draftEvaluations: evaluationStats[0]?.draft_count || 0,
      submittedEvaluations: evaluationStats[0]?.submitted_count || 0,
      reviewedEvaluations: evaluationStats[0]?.reviewed_count || 0,
      totalForms: formStats[0]?.total_forms || 0,
      averageScore: avgScore[0]?.avg_score || 0,
    }
  } catch (error) {
    console.error("[v0] Error fetching system stats:", error)
    return {
      totalUsers: 0,
      totalEvaluations: 0,
      draftEvaluations: 0,
      submittedEvaluations: 0,
      reviewedEvaluations: 0,
      totalForms: 0,
      averageScore: 0,
    }
  }
}

// ดึงรายชื่อผู้ใช้ทั้งหมด
export async function getAllUsers() {
  return query(
    `SELECT u.*, ut.type_name_th 
     FROM users u
     JOIN user_types ut ON u.user_type_id = ut.id
     ORDER BY u.created_at DESC`,
  )
}

// ดึงการประเมินทั้งหมด
export async function getAllEvaluations() {
  return query(
    `SELECT e.*, 
            ef.form_name,
            u1.first_name as evaluator_first_name, u1.last_name as evaluator_last_name,
            u2.first_name as evaluated_first_name, u2.last_name as evaluated_last_name,
            u2.position, u2.department
     FROM evaluations e
     JOIN evaluation_forms ef ON e.form_id = ef.id
     JOIN users u ON e.evaluator_id = u1.id
     JOIN users u2 ON e.evaluated_user_id = u2.id
     ORDER BY e.created_at DESC
     LIMIT 50`,
  )
}

// ดึงแบบประเมินทั้งหมด
export async function getAllForms() {
  return query(
    `SELECT ef.*, 
            u.first_name, u.last_name,
            (SELECT COUNT(*) FROM evaluations WHERE form_id = ef.id) as usage_count
     FROM evaluation_forms ef
     LEFT JOIN users u ON ef.created_by = u.id
     ORDER BY ef.created_at DESC`,
  )
}

// สร้างแบบประเมินใหม่
export async function createForm(data: {
  form_name: string
  description?: string
  created_by: number
}): Promise<number> {
  const result: any = await query(
    "INSERT INTO evaluation_forms (form_name, description, created_by) VALUES (?, ?, ?)",
    [data.form_name, data.description || null, data.created_by],
  )
  return result.insertId
}

// เพิ่มคำถามในแบบประเมิน
export async function addQuestion(data: {
  form_id: number
  question_text: string
  question_type: "rating" | "text" | "multiple_choice"
  question_order: number
  is_required: boolean
  max_score: number
}) {
  const result: any = await query(
    `INSERT INTO evaluation_questions 
     (form_id, question_text, question_type, question_order, is_required, max_score)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [data.form_id, data.question_text, data.question_type, data.question_order, data.is_required, data.max_score],
  )
  return result.insertId
}

// อัพเดทสถานะผู้ใช้
export async function updateUserStatus(userId: number, isActive: boolean) {
  await query("UPDATE users SET is_active = ? WHERE id = ?", [isActive, userId])
}

// ลบแบบประเมิน
export async function deleteForm(formId: number) {
  await query("UPDATE evaluation_forms SET is_active = FALSE WHERE id = ?", [formId])
}
