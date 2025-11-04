import { redirect } from "next/navigation"
import { cookies } from "next/headers"
import { getUserById } from "@/lib/auth"
import { getUserEvaluations } from "@/lib/evaluations"
import EvaluationsClient from "./evaluations-client"

export default async function EvaluationsPage() {
  const cookieStore = await cookies()
  const userId = cookieStore.get("user_id")?.value

  if (!userId) {
    redirect("/login")
  }

  const user = await getUserById(Number.parseInt(userId))

  if (!user) {
    redirect("/login")
  }

  const evaluations = await getUserEvaluations(user.id, user.user_type_id)

  return <EvaluationsClient user={user} evaluations={evaluations} />
}
