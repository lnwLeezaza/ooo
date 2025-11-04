"use client"

import { useState, useEffect, use } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Loader2, Save, Send } from "lucide-react"

export default function EvaluationPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [evaluation, setEvaluation] = useState<any>(null)
  const [questions, setQuestions] = useState<any[]>([])
  const [answers, setAnswers] = useState<Record<number, any>>({})

  useEffect(() => {
    fetchEvaluation()
  }, [])

  const fetchEvaluation = async () => {
    try {
      const response = await fetch(`/api/evaluations/${resolvedParams.id}`)
      if (response.ok) {
        const data = await response.json()
        setEvaluation(data.evaluation)
        setQuestions(data.questions)

        // แปลงคำตอบเป็น object สำหรับใช้งานง่าย
        const answersMap: Record<number, any> = {}
        data.answers.forEach((answer: any) => {
          answersMap[answer.question_id] = answer
        })
        setAnswers(answersMap)
      } else {
        setError("ไม่พบการประเมิน")
      }
    } catch (error) {
      console.error("[v0] Failed to fetch evaluation:", error)
      setError("เกิดข้อผิดพลาดในการโหลดข้อมูล")
    } finally {
      setLoading(false)
    }
  }

  const handleAnswerChange = (questionId: number, value: any, type: string) => {
    setAnswers({
      ...answers,
      [questionId]: {
        question_id: questionId,
        answer_value: type === "rating" ? Number.parseInt(value) : null,
        answer_text: type === "text" ? value : null,
      },
    })
  }

  const handleSave = async () => {
    setSaving(true)
    setError("")
    setSuccess("")

    try {
      // บันทึกทุกคำตอบ
      for (const answer of Object.values(answers)) {
        await fetch(`/api/evaluations/${resolvedParams.id}/answer`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(answer),
        })
      }

      setSuccess("บันทึกคำตอบสำเร็จ")
      setTimeout(() => setSuccess(""), 3000)
    } catch (error) {
      setError("เกิดข้อผิดพลาดในการบันทึก")
    } finally {
      setSaving(false)
    }
  }

  const handleSubmit = async () => {
    // ตรวจสอบว่าตอบคำถามที่จำเป็นครบหรือไม่
    const requiredQuestions = questions.filter((q) => q.is_required)
    const unansweredRequired = requiredQuestions.filter(
      (q) => !answers[q.id] || (!answers[q.id].answer_value && !answers[q.id].answer_text),
    )

    if (unansweredRequired.length > 0) {
      setError("กรุณาตอบคำถามที่จำเป็นให้ครบถ้วน")
      return
    }

    setSubmitting(true)
    setError("")

    try {
      // บันทึกคำตอบก่อน
      for (const answer of Object.values(answers)) {
        await fetch(`/api/evaluations/${resolvedParams.id}/answer`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(answer),
        })
      }

      // ส่งการประเมิน
      const response = await fetch(`/api/evaluations/${resolvedParams.id}/submit`, {
        method: "POST",
      })

      if (response.ok) {
        router.push("/dashboard?submitted=true")
      } else {
        setError("เกิดข้อผิดพลาดในการส่งการประเมิน")
      }
    } catch (error) {
      setError("เกิดข้อผิดพลาดในการส่งการประเมิน")
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!evaluation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container mx-auto px-4 py-8">
          <Alert variant="destructive">
            <AlertDescription>ไม่พบการประเมิน</AlertDescription>
          </Alert>
        </div>
      </div>
    )
  }

  const isReadOnly = evaluation.status !== "draft"

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Button variant="ghost" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" />
              กลับไปแดชบอร์ด
            </Link>
          </Button>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{evaluation.form_name}</CardTitle>
                  <CardDescription>
                    ประเมิน: {evaluation.evaluated_first_name} {evaluation.evaluated_last_name}
                    {evaluation.evaluated_position && ` - ${evaluation.evaluated_position}`}
                  </CardDescription>
                </div>
                <Badge variant={evaluation.status === "draft" ? "outline" : "default"}>
                  {evaluation.status === "draft" && "แบบร่าง"}
                  {evaluation.status === "submitted" && "ส่งแล้ว"}
                  {evaluation.status === "reviewed" && "ตรวจสอบแล้ว"}
                </Badge>
              </div>
            </CardHeader>
          </Card>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {success && (
            <Alert className="bg-green-50 border-green-200">
              <AlertDescription className="text-green-800">{success}</AlertDescription>
            </Alert>
          )}

          {questions.map((question, index) => (
            <Card key={question.id}>
              <CardHeader>
                <CardTitle className="text-lg">
                  {index + 1}. {question.question_text}
                  {question.is_required && <span className="text-destructive ml-1">*</span>}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {question.question_type === "rating" && (
                  <RadioGroup
                    value={answers[question.id]?.answer_value?.toString() || ""}
                    onValueChange={(value) => handleAnswerChange(question.id, value, "rating")}
                    disabled={isReadOnly}
                  >
                    <div className="flex gap-6">
                      {Array.from({ length: question.max_score }, (_, i) => i + 1).map((score) => (
                        <div key={score} className="flex items-center space-x-2">
                          <RadioGroupItem value={score.toString()} id={`q${question.id}-${score}`} />
                          <Label htmlFor={`q${question.id}-${score}`}>{score}</Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                )}

                {question.question_type === "text" && (
                  <Textarea
                    value={answers[question.id]?.answer_text || ""}
                    onChange={(e) => handleAnswerChange(question.id, e.target.value, "text")}
                    placeholder="กรอกคำตอบของคุณ..."
                    rows={4}
                    disabled={isReadOnly}
                  />
                )}
              </CardContent>
            </Card>
          ))}

          {!isReadOnly && (
            <div className="flex gap-4">
              <Button onClick={handleSave} disabled={saving || submitting} variant="outline">
                {saving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    กำลังบันทึก...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    บันทึกแบบร่าง
                  </>
                )}
              </Button>
              <Button onClick={handleSubmit} disabled={saving || submitting} className="flex-1">
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    กำลังส่ง...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    ส่งการประเมิน
                  </>
                )}
              </Button>
            </div>
          )}

          {isReadOnly && evaluation.total_score && (
            <Card>
              <CardHeader>
                <CardTitle>คะแนนรวม</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-primary">{evaluation.total_score}</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
