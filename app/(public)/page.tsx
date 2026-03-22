import type { Metadata } from "next"
import { CatalogClient } from "@/components/catalog/catalog-client"
import { getPlants } from "@/lib/supabase/queries/plants"
import { getCategories } from "@/lib/supabase/queries/categories"

export const metadata: Metadata = {
  title: "Catálogo",
}

export default async function CatalogPage() {
  const [plants, categories] = await Promise.all([
    getPlants(),
    getCategories(),
  ])

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Catálogo de Plantas</h1>
        <p className="text-muted-foreground">
          Explora nuestra colección y encuentra la planta perfecta para ti.
        </p>
      </div>
      <CatalogClient plants={plants} categories={categories} />
    </div>
  )
}
