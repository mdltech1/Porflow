import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { AdminSidebar } from "@/components/admin/AdminSidebar"
import { Toaster } from "@/components/ui/sonner"

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const role = (session.user as { role?: string }).role
  if (role !== "admin") redirect("/dashboard")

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
        <main className="pt-14 md:pt-0 p-4 sm:p-6 md:p-8 max-w-6xl">
          {children}
        </main>
      </div>
      <Toaster richColors position="top-right" />
    </div>
  )
}
