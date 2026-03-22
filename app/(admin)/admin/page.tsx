import type { Metadata } from "next"
import { StatsCard } from "@/components/admin/stats-card"
import { getPlantStats } from "@/lib/supabase/queries/plants"
import { getCategoryCount } from "@/lib/supabase/queries/categories"
import { Leaf, PlusCircle, Tag } from "lucide-react"

export const metadata: Metadata = {
  title: "Admin — Dashboard",
}

export default async function AdminDashboardPage() {
  const [stats, categoryCount] = await Promise.all([
    getPlantStats(),
    getCategoryCount(),
  ])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Resumen de tu catálogo.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatsCard title="Plantas totales" value={stats.total} icon={Leaf} />
        <StatsCard title="Añadidas este mes" value={stats.addedThisMonth} icon={PlusCircle} />
        <StatsCard title="Categorías" value={categoryCount} icon={Tag} />
      </div>
    </div>
  )
}
