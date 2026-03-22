import type { Metadata } from "next"
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button-variants"
import { PlantTable } from "@/components/admin/plant-table"
import { getPlants } from "@/lib/supabase/queries/plants"
import { PlusCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "Admin — Plantas",
}

export default async function AdminPlantsPage() {
  const plants = await getPlants()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Plantas</h1>
          <p className="text-muted-foreground">Gestiona el catálogo.</p>
        </div>
        <Link href="/admin/plantas/nueva" className={buttonVariants()}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Nueva planta
        </Link>
      </div>
      <PlantTable plants={plants} />
    </div>
  )
}
