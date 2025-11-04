import { redirect } from "next/navigation"
import { cookies } from "next/headers"
import { getUserById } from "@/lib/auth"
import { getSystemStats, getAllUsers, getAllEvaluations, getAllForms } from "@/lib/admin"
import AdminClient from "./admin-client"

export default async function AdminPage() {
  const cookieStore = await cookies()
  const userId = cookieStore.get("user_id")?.value

  if (!userId) {
    redirect("/login")
  }

  const user = await getUserById(Number.parseInt(userId))

  if (!user || (user.user_type_id !== 3 && user.user_type_id !== 4)) {
    redirect("/dashboard")
  }

  const stats = await getSystemStats()
  const users = await getAllUsers()
  const evaluations = await getAllEvaluations()
  const forms = await getAllForms()

  return <AdminClient user={user} stats={stats} users={users} evaluations={evaluations} forms={forms} />
}
