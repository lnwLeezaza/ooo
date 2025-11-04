"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowLeft, Users, ClipboardList, FileText, CheckCircle2, Clock, TrendingUp, UserCheck } from "lucide-react"

interface AdminClientProps {
  user: any
  stats: any
  users: any[]
  evaluations: any[]
  forms: any[]
}

export default function AdminClient({ user, stats, users, evaluations, forms }: AdminClientProps) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("overview")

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
      <header className="bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">แผงควบคุมผู้ดูแลระบบ</h1>
              <p className="text-sm text-muted-foreground">จัดการระบบประเมินบุคลากร</p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/dashboard">
                <ArrowLeft className="mr-2 h-4 w-4" />
                กลับไปแดชบอร์ด
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="overview">ภาพรวม</TabsTrigger>
            <TabsTrigger value="users">ผู้ใช้</TabsTrigger>
            <TabsTrigger value="evaluations">การประเมิน</TabsTrigger>
            <TabsTrigger value="forms">แบบประเมิน</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">ผู้ใช้ทั้งหมด</p>
                      <p className="text-2xl font-bold">{stats.totalUsers}</p>
                    </div>
                    <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                      <Users className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">การประเมินทั้งหมด</p>
                      <p className="text-2xl font-bold">{stats.totalEvaluations}</p>
                    </div>
                    <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
                      <ClipboardList className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">แบบประเมิน</p>
                      <p className="text-2xl font-bold">{stats.totalForms}</p>
                    </div>
                    <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center">
                      <FileText className="h-6 w-6 text-purple-600" />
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
                    <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center">
                      <TrendingUp className="h-6 w-6 text-orange-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium">แบบร่าง</p>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <p className="text-3xl font-bold">{stats.draftEvaluations}</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium">ส่งแล้ว</p>
                    <UserCheck className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <p className="text-3xl font-bold">{stats.submittedEvaluations}</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium">ตรวจสอบแล้ว</p>
                    <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <p className="text-3xl font-bold">{stats.reviewedEvaluations}</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>ผู้ใช้ทั้งหมด</CardTitle>
                <CardDescription>จัดการผู้ใช้ในระบบ</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ชื่อ-นามสกุล</TableHead>
                      <TableHead>อีเมล</TableHead>
                      <TableHead>ประเภท</TableHead>
                      <TableHead>แผนก</TableHead>
                      <TableHead>ตำแหน่ง</TableHead>
                      <TableHead>สถานะ</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user: any) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">
                          {user.first_name} {user.last_name}
                        </TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{user.type_name_th}</TableCell>
                        <TableCell>{user.department || "-"}</TableCell>
                        <TableCell>{user.position || "-"}</TableCell>
                        <TableCell>
                          {user.is_active ? (
                            <Badge className="bg-green-500">ใช้งาน</Badge>
                          ) : (
                            <Badge variant="secondary">ไม่ใช้งาน</Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="evaluations">
            <Card>
              <CardHeader>
                <CardTitle>การประเมินทั้งหมด</CardTitle>
                <CardDescription>ดูและจัดการการประเมินในระบบ</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>แบบประเมิน</TableHead>
                      <TableHead>ผู้ประเมิน</TableHead>
                      <TableHead>ผู้ถูกประเมิน</TableHead>
                      <TableHead>คะแนน</TableHead>
                      <TableHead>สถานะ</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {evaluations.map((evaluation: any) => (
                      <TableRow
                        key={evaluation.id}
                        className="cursor-pointer hover:bg-slate-50"
                        onClick={() => router.push(`/evaluations/${evaluation.id}`)}
                      >
                        <TableCell className="font-medium">{evaluation.form_name}</TableCell>
                        <TableCell>
                          {evaluation.evaluator_first_name} {evaluation.evaluator_last_name}
                        </TableCell>
                        <TableCell>
                          {evaluation.evaluated_first_name} {evaluation.evaluated_last_name}
                          {evaluation.position && (
                            <span className="text-xs text-muted-foreground block">{evaluation.position}</span>
                          )}
                        </TableCell>
                        <TableCell>{evaluation.total_score || "-"}</TableCell>
                        <TableCell>{getStatusBadge(evaluation.status)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="forms">
            <Card>
              <CardHeader>
                <CardTitle>แบบประเมินทั้งหมด</CardTitle>
                <CardDescription>จัดการแบบประเมินในระบบ</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ชื่อแบบประเมิน</TableHead>
                      <TableHead>คำอธิบาย</TableHead>
                      <TableHead>สร้างโดย</TableHead>
                      <TableHead>จำนวนการใช้งาน</TableHead>
                      <TableHead>สถานะ</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {forms.map((form: any) => (
                      <TableRow key={form.id}>
                        <TableCell className="font-medium">{form.form_name}</TableCell>
                        <TableCell className="max-w-xs truncate">{form.description || "-"}</TableCell>
                        <TableCell>
                          {form.first_name} {form.last_name}
                        </TableCell>
                        <TableCell>{form.usage_count}</TableCell>
                        <TableCell>
                          {form.is_active ? (
                            <Badge className="bg-green-500">ใช้งาน</Badge>
                          ) : (
                            <Badge variant="secondary">ไม่ใช้งาน</Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
