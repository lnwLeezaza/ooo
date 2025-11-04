"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, Loader2 } from "lucide-react"

export default function CreateEvaluationPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [forms, setForms] = useState<any[]>([])
  const [users, setUsers] = useState<any[]>([])
  const [formData, setFormData] = useState({
    form_id: "",
    evaluated_user_id: "",
    evaluation_period: "",
  })

  useEffect(() => {
    fetchForms()
    fetchUsers()
  }, [])

  const fetchForms = async () => {
    try {
      const response = await fetch("/api/evaluations/forms")
      if (response.ok) {
        const data = await response.json()
        setForms(data)
      }
    } catch (error) {
      console.error("[v0] Failed to fetch forms:", error)
    }
  }

  const fetchUsers = async () => {
    try {
      const response = await fetch("/api/evaluations/users")
      if (response.ok) {
        const data = await response.json()
        setUsers(data)
      }
    } catch (error) {
      console.error("[v0] Failed to fetch users:", error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const response = await fetch("/api/evaluations/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        router.push(`/evaluations/${data.evaluationId}`)
      } else {
        setError(data.error || "เกิดข้อผิดพลาดในการสร้างการประเมิน")
      }
    } catch (error) {
      setError("เกิดข้อผิดพลาดในการเชื่อมต่อ")
    } finally {
      setLoading(false)
    }
  }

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

        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>สร้างการประเมินใหม่</CardTitle>
            <CardDescription>เลือกแบบประเมินและผู้ที่จะถูกประเมิน</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="form_id">แบบประเมิน *</Label>
                <Select
                  value={formData.form_id}
                  onValueChange={(value) => setFormData({ ...formData, form_id: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="เลือกแบบประเมิน" />
                  </SelectTrigger>
                  <SelectContent>
                    {forms.map((form) => (
                      <SelectItem key={form.id} value={form.id.toString()}>
                        {form.form_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="evaluated_user_id">ผู้ถูกประเมิน *</Label>
                <Select
                  value={formData.evaluated_user_id}
                  onValueChange={(value) => setFormData({ ...formData, evaluated_user_id: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="เลือกผู้ถูกประเมิน" />
                  </SelectTrigger>
                  <SelectContent>
                    {users.map((user) => (
                      <SelectItem key={user.id} value={user.id.toString()}>
                        {user.first_name} {user.last_name}
                        {user.position && ` - ${user.position}`}
                        {user.department && ` (${user.department})`}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="evaluation_period">รอบการประเมิน</Label>
                <Input
                  id="evaluation_period"
                  placeholder="เช่น Q1 2024, ประจำปี 2567"
                  value={formData.evaluation_period}
                  onChange={(e) => setFormData({ ...formData, evaluation_period: e.target.value })}
                />
              </div>

              <div className="flex gap-4">
                <Button type="submit" disabled={loading} className="flex-1">
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      กำลังสร้าง...
                    </>
                  ) : (
                    "สร้างการประเมิน"
                  )}
                </Button>
                <Button type="button" variant="outline" onClick={() => router.back()} disabled={loading}>
                  ยกเลิก
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
