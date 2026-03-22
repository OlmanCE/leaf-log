import type { Metadata } from "next"
import { PlantForm } from "@/components/admin/plant-form"
import { getCategories } from "@/lib/supabase/queries/categories"

export const metadata: Metadata = {
  title: "Admin — Nueva Planta",
}

export default async function NewPlantPage() {
  const categories = await getCategories()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Nueva Planta</h1>
        <p className="text-muted-foreground">Añade una nueva planta al catálogo.</p>
      </div>
      <PlantForm categories={categories} />
    </div>
  )
}
