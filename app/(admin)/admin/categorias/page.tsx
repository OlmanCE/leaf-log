import type { Metadata } from "next"
import { CategoryManager } from "@/components/admin/category-manager"
import { getCategories } from "@/lib/supabase/queries/categories"

export const metadata: Metadata = {
  title: "Admin — Categorías",
}

export default async function AdminCategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Categorías</h1>
        <p className="text-muted-foreground">
          Gestiona las categorías del catálogo. Si renombras una, todas las plantas se actualizan automáticamente.
        </p>
      </div>
      <CategoryManager categories={categories} />
    </div>
  )
}
