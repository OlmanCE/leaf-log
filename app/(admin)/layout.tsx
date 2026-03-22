import { AdminSidebar } from "@/components/shared/admin-sidebar"
import { AdminTopbar } from "@/components/shared/admin-topbar"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Topbar visible solo en móvil */}
      <AdminTopbar />

      <div className="flex flex-1">
        {/* Sidebar visible en md+ */}
        <AdminSidebar />

        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
