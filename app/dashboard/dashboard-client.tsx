"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  Settings,
  LogOut,
  FileText,
  CheckCircle2,
  Clock,
  TrendingUp,
} from "lucide-react"

interface User {
  id: number
  email: string
  first_name: string
  last_name: string
  user_type_id: number
  department: string | null
  position: string | null
}

interface DashboardStats {
  totalEvaluations: number
  pendingEvaluations: number
  completedEvaluations: number
  averageScore: number
}

interface DashboardClientProps {
  user: User
  userTypeName: string
  stats: DashboardStats
  recentEvaluations: any[]
}

export default function DashboardClient({ user, userTypeName, stats, recentEvaluations }: DashboardClientProps) {
  const router = useRouter()

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" })
      router.push("/login")
    } catch (error) {
      console.error("[v0] Logout error:", error)
    }
  }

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
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold">
                {user.first_name.charAt(0)}
              </div>
              <div>
                <h2 className="font-semibold text-lg">
                  {user.first_name} {user.last_name}
                </h2>
                <p className="text-sm text-muted-foreground">{userTypeName}</p>
              </div>
            </div>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              ออกจากระบบ
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">เมนู</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="default" className="w-full justify-start">
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  แดชบอร์ด
                </Button>
                <Button variant="ghost" className="w-full justify-start" onClick={() => router.push("/evaluations")}>
                  <ClipboardList className="mr-2 h-4 w-4" />
                  การประเมิน
                </Button>
                {(user.user_type_id === 3 || user.user_type_id === 4) && (
                  <Button variant="ghost" className="w-full justify-start" onClick={() => router.push("/admin")}>
                    <Users className="mr-2 h-4 w-4" />
                    จัดการระบบ
                  </Button>
                )}
                <Button variant="ghost" className="w-full justify-start">
                  <Settings className="mr-2 h-4 w-4" />
                  ตั้งค่า
                </Button>
              </CardContent>
            </Card>

            {/* User Info Card */}
            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-lg">ข้อมูลส่วนตัว</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div>
                  <p className="text-muted-foreground">อีเมล</p>
                  <p className="font-medium">{user.email}</p>
                </div>
                {user.department && (
                  <div>
                    <p className="text-muted-foreground">แผนก</p>
                    <p className="font-medium">{user.department}</p>
                  </div>
                )}
                {user.position && (
                  <div>
                    <p className="text-muted-foreground">ตำแหน่ง</p>
                    <p className="font-medium">{user.position}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3 space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">แดชบอร์ด</h1>
              <p className="text-muted-foreground">ภาพรวมการประเมินและข้อมูลสำคัญ</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">การประเมินทั้งหมด</p>
                      <p className="text-2xl font-bold">{stats.totalEvaluations}</p>
                    </div>
                    <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                      <FileText className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">รอดำเนินการ</p>
                      <p className="text-2xl font-bold">{stats.pendingEvaluations}</p>
                    </div>
                    <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center">
                      <Clock className="h-6 w-6 text-orange-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">เสร็จสิ้น</p>
                      <p className="text-2xl font-bold">{stats.completedEvaluations}</p>
                    </div>
                    <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle2 className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">คะแนนเฉลี่ย</p>
                      <p className="text-2xl font-bold">
                        {stats.averageScore > 0 ? stats.averageScore.toFixed(2) : "-"}
                      </p>
                    </div>
                    <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center">
                      <TrendingUp className="h-6 w-6 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Evaluations */}
            <Card>
              <CardHeader>
                <CardTitle>การประเมินล่าสุด</CardTitle>
                <CardDescription>รายการประเมินที่เกี่ยวข้องกับคุณ</CardDescription>
              </CardHeader>
              <CardContent>
                {recentEvaluations.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <ClipboardList className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>ยังไม่มีการประเมิน</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {recentEvaluations.map((evaluation: any) => (
                      <div
                        key={evaluation.id}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors"
                      >
                        <div className="flex-1">
                          <h4 className="font-semibold">{evaluation.form_name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {evaluation.first_name
                              ? `ประเมิน: ${evaluation.first_name} ${evaluation.last_name}`
                              : `ประเมินโดย: ${evaluation.evaluator_first_name} ${evaluation.evaluator_last_name}`}
                          </p>
                          {evaluation.position && (
                            <p className="text-xs text-muted-foreground">{evaluation.position}</p>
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

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>การดำเนินการด่วน</CardTitle>
                <CardDescription>ฟังก์ชันที่ใช้บ่อย</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button
                    variant="outline"
                    className="h-auto py-4 flex-col items-start bg-transparent"
                    onClick={() => router.push("/evaluations")}
                  >
                    <ClipboardList className="h-5 w-5 mb-2" />
                    <span className="font-semibold">ดูการประเมินทั้งหมด</span>
                    <span className="text-xs text-muted-foreground">จัดการและดูรายละเอียดการประเมิน</span>
                  </Button>

                  {(user.user_type_id === 2 || user.user_type_id === 3 || user.user_type_id === 4) && (
                    <Button
                      variant="outline"
                      className="h-auto py-4 flex-col items-start bg-transparent"
                      onClick={() => router.push("/evaluations/create")}
                    >
                      <FileText className="h-5 w-5 mb-2" />
                      <span className="font-semibold">สร้างการประเมินใหม่</span>
                      <span className="text-xs text-muted-foreground">เริ่มต้นการประเมินพนักงาน</span>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </main>
        </div>
      </div>
    </div>
  )
}
