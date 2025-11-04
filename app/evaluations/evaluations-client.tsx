"use client"

import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Plus, ClipboardList } from "lucide-react"

interface User {
  id: number
  user_type_id: number
}

interface EvaluationsClientProps {
  user: User
  evaluations: any[]
}

export default function EvaluationsClient({ user, evaluations }: EvaluationsClientProps) {
  const router = useRouter()

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "submitted":
        return <Badge className="bg-blue-500">ส่งแล้ว</Badge>
      case "reviewed":
        return <Badge className="bg-green-500">ตรวจสอบแล้ว</Badge>
      case "draft":
        return <Badge variant="outline">แบบร่าง</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <Button variant="ghost" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" />
              กลับไปแดชบอร์ด
            </Link>
          </Button>

          {(user.user_type_id === 2 || user.user_type_id === 3 || user.user_type_id === 4) && (
            <Button asChild>
              <Link href="/evaluations/create">
                <Plus className="mr-2 h-4 w-4" />
                สร้างการประเมินใหม่
              </Link>
            </Button>
          )}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>การประเมินทั้งหมด</CardTitle>
            <CardDescription>จัดการและดูรายละเอียดการประเมินของคุณ</CardDescription>
          </CardHeader>
          <CardContent>
            {evaluations.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <ClipboardList className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>ยังไม่มีการประเมิน</p>
              </div>
            ) : (
              <div className="space-y-4">
                {evaluations.map((evaluation: any) => (
                  <div
                    key={evaluation.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                    onClick={() => router.push(`/evaluations/${evaluation.id}`)}
                  >
                    <div className="flex-1">
                      <h4 className="font-semibold">{evaluation.form_name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {evaluation.first_name
                          ? `ประเมิน: ${evaluation.first_name} ${evaluation.last_name}`
                          : `ประเมินโดย: ${evaluation.evaluator_first_name} ${evaluation.evaluator_last_name}`}
                      </p>
                      {evaluation.position && <p className="text-xs text-muted-foreground">{evaluation.position}</p>}
                      {evaluation.evaluation_period && (
                        <p className="text-xs text-muted-foreground">รอบ: {evaluation.evaluation_period}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-4">
                      {evaluation.total_score && (
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">คะแนน</p>
                          <p className="font-semibold">{evaluation.total_score}</p>
                        </div>
                      )}
                      {getStatusBadge(evaluation.status)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
