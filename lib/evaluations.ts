import { query } from "./db"

export interface EvaluationForm {
  id: number
  form_name: string
  description: string | null
  is_active: boolean
  created_by: number
  created_at: Date
}

export interface EvaluationQuestion {
  id: number
  form_id: number
  question_text: string
  question_type: "rating" | "text" | "multiple_choice"
  question_order: number
  is_required: boolean
  max_score: number
}

export interface Evaluation {
  id: number
  form_id: number
  evaluator_id: number
  evaluated_user_id: number
  evaluation_period: string | null
  status: "draft" | "submitted" | "reviewed"
  total_score: number | null
  submitted_at: Date | null
}

// ดึงแบบประเมินทั้งหมดที่ active
export async function getActiveForms(): Promise<EvaluationForm[]> {
  return query<EvaluationForm[]>("SELECT * FROM evaluation_forms WHERE is_active = TRUE ORDER BY created_at DESC")
}

// ดึงคำถามในแบบประเมิน
export async function getFormQuestions(formId: number): Promise<EvaluationQuestion[]> {
  return query<EvaluationQuestion[]>("SELECT * FROM evaluation_questions WHERE form_id = ? ORDER BY question_order", [
    formId,
  ])
}

// ดึงรายชื่อพนักงานที่สามารถประเมินได้
export async function getEvaluableUsers(evaluatorId: number) {
  return query(
    `SELECT id, email, first_name, last_name, department, position 
     FROM users 
     WHERE id != ? AND is_active = TRUE 
     ORDER BY first_name, last_name`,
    [evaluatorId],
  )
}

// สร้างการประเมินใหม่
export async function createEvaluation(data: {
  form_id: number
  evaluator_id: number
  evaluated_user_id: number
  evaluation_period?: string
}): Promise<number> {
  const result: any = await query(
    `INSERT INTO evaluations (form_id, evaluator_id, evaluated_user_id, evaluation_period, status)
     VALUES (?, ?, ?, ?, 'draft')`,
    [data.form_id, data.evaluator_id, data.evaluated_user_id, data.evaluation_period || null],
  )
  return result.insertId
}

// บันทึกคำตอบ
export async function saveAnswer(data: {
  evaluation_id: number
  question_id: number
  answer_value?: number
  answer_text?: string
}) {
  // ตรวจสอบว่ามีคำตอบอยู่แล้วหรือไม่
  const existing: any[] = await query("SELECT id FROM evaluation_answers WHERE evaluation_id = ? AND question_id = ?", [
    data.evaluation_id,
    data.question_id,
  ])

  if (existing.length > 0) {
    // อัพเดทคำตอบเดิม
    await query("UPDATE evaluation_answers SET answer_value = ?, answer_text = ? WHERE id = ?", [
      data.answer_value || null,
      data.answer_text || null,
      existing[0].id,
    ])
  } else {
    // สร้างคำตอบใหม่
    await query(
      "INSERT INTO evaluation_answers (evaluation_id, question_id, answer_value, answer_text) VALUES (?, ?, ?, ?)",
      [data.evaluation_id, data.question_id, data.answer_value || null, data.answer_text || null],
    )
  }
}

// ส่งการประเมิน
export async function submitEvaluation(evaluationId: number) {
  // คำนวณคะแนนรวม
  const scores: any[] = await query(
    `SELECT SUM(ea.answer_value) as total
     FROM evaluation_answers ea
     JOIN evaluation_questions eq ON ea.question_id = eq.id
     WHERE ea.evaluation_id = ? AND eq.question_type = 'rating'`,
    [evaluationId],
  )

  const totalScore = scores[0]?.total || 0

  await query("UPDATE evaluations SET status = ?, total_score = ?, submitted_at = NOW() WHERE id = ?", [
    "submitted",
    totalScore,
    evaluationId,
  ])
}

// ดึงการประเมินตาม ID
export async function getEvaluationById(id: number) {
  const result: any[] = await query(
    `SELECT e.*, 
            ef.form_name,
            u1.first_name as evaluator_first_name, u1.last_name as evaluator_last_name,
            u2.first_name as evaluated_first_name, u2.last_name as evaluated_last_name,
            u2.position as evaluated_position, u2.department as evaluated_department
     FROM evaluations e
     JOIN evaluation_forms ef ON e.form_id = ef.id
     JOIN users u1 ON e.evaluator_id = u1.id
     JOIN users u2 ON e.evaluated_user_id = u2.id
     WHERE e.id = ?`,
    [id],
  )
  return result[0] || null
}

// ดึงคำตอบของการประเมิน
export async function getEvaluationAnswers(evaluationId: number) {
  return query("SELECT * FROM evaluation_answers WHERE evaluation_id = ?", [evaluationId])
}

// ดึงการประเมินทั้งหมดของผู้ใช้
export async function getUserEvaluations(userId: number, userTypeId: number) {
  // ถ้าเป็น manager, HR, หรือ admin ให้ดูการประเมินที่ตนเองทำ
  if (userTypeId === 2 || userTypeId === 3 || userTypeId === 4) {
    return query(
      `SELECT e.*, 
              ef.form_name,
              u.first_name, u.last_name, u.position, u.department
       FROM evaluations e
       JOIN evaluation_forms ef ON e.form_id = ef.id
       JOIN users u ON e.evaluated_user_id = u.id
       WHERE e.evaluator_id = ?
       ORDER BY e.created_at DESC`,
      [userId],
    )
  }

  // ถ้าเป็นพนักงานทั่วไป ให้ดูการประเมินที่ตนเองถูกประเมิน
  return query(
    `SELECT e.*, 
            ef.form_name,
            u.first_name as evaluator_first_name, u.last_name as evaluator_last_name
     FROM evaluations e
     JOIN evaluation_forms ef ON e.form_id = ef.id
     JOIN users u ON e.evaluator_id = u.id
     WHERE e.evaluated_user_id = ?
     ORDER BY e.created_at DESC`,
    [userId],
  )
}
