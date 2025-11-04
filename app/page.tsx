import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ClipboardCheck, Users, BarChart3, Shield } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 text-slate-900">ระบบประเมินบุคลากร</h1>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            ระบบจัดการและประเมินผลการปฏิบัติงานของบุคลากรอย่างมีประสิทธิภาพ
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/login">เข้าสู่ระบบ</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/register">สมัครสมาชิก</Link>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                  <ClipboardCheck className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">แบบประเมินที่หลากหลาย</h3>
                <p className="text-sm text-muted-foreground">สร้างและจัดการแบบประเมินได้ตามความต้องการ</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2">จัดการผู้ใช้</h3>
                <p className="text-sm text-muted-foreground">แบ่งประเภทผู้ใช้และกำหนดสิทธิ์การเข้าถึง</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-semibold mb-2">รายงานและวิเคราะห์</h3>
                <p className="text-sm text-muted-foreground">ดูผลการประเมินและสรุปข้อมูลเชิงสถิติ</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-orange-600" />
                </div>
                <h3 className="font-semibold mb-2">ปลอดภัยและเชื่อถือได้</h3>
                <p className="text-sm text-muted-foreground">ระบบรักษาความปลอดภัยข้อมูลระดับสูง</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="max-w-3xl mx-auto">
          <CardContent className="pt-6">
            <h2 className="text-2xl font-bold mb-4 text-center">ประเภทผู้ใช้ในระบบ</h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
                  1
                </div>
                <div>
                  <h4 className="font-semibold">พนักงาน</h4>
                  <p className="text-sm text-muted-foreground">พนักงานทั่วไป สามารถรับการประเมินและประเมินตนเอง</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
                  2
                </div>
                <div>
                  <h4 className="font-semibold">ผู้จัดการ</h4>
                  <p className="text-sm text-muted-foreground">ผู้จัดการแผนก สามารถประเมินพนักงานในทีม</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                <div className="h-8 w-8 rounded-full bg-purple-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
                  3
                </div>
                <div>
                  <h4 className="font-semibold">ฝ่ายทรัพยากรบุคคล</h4>
                  <p className="text-sm text-muted-foreground">เจ้าหน้าที่ HR สามารถดูรายงานและจัดการแบบประเมิน</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                <div className="h-8 w-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
                  4
                </div>
                <div>
                  <h4 className="font-semibold">ผู้ดูแลระบบ</h4>
                  <p className="text-sm text-muted-foreground">ผู้ดูแลระบบทั้งหมด มีสิทธิ์เข้าถึงทุกฟังก์ชัน</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
