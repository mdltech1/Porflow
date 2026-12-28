import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { AdminSidebar } from "@/components/admin/AdminSidebar"

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  if (session.user.role !== "admin") redirect("/dashboard")

  return (
    <div className="min-h-screen bg-[#080C14]">
      <AdminSidebar
        admin={{
          name: session.user.name,
          email: session.user.email,
          image: session.user.image,
        }}
      />
      <div className="md:ml-64 min-h-screen">
        <main className="p-4 pt-20 sm:p-6 sm:pt-20 md:p-8 max-w-6xl">
          {children}
        </main>
      </div>
    </div>
  )
}
