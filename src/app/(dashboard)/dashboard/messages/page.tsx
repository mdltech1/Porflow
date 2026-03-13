import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getContactMessages } from "@/services/portfolio.service"
import { MessagesClient } from "@/components/dashboard/MessagesClient"

export default async function MessagesPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const messages = await getContactMessages(session.user.id)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Messages</h1>
        <p className="text-white/40 text-sm mt-1">Messages reçus via le formulaire de contact de votre portfolio</p>
      </div>
      <MessagesClient initialMessages={messages} />
    </div>
  )
}
