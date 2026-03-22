import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { PlantForm } from "@/components/admin/plant-form"
import { getPlantById } from "@/lib/supabase/queries/plants"
import { getCategories } from "@/lib/supabase/queries/categories"

type Props = {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const plant = await getPlantById(id)
  if (!plant) return { title: "Planta no encontrada" }
  return { title: `Admin — Editar: ${plant.name}` }
}

export default async function EditPlantPage({ params }: Props) {
  const { id } = await params
  const [plant, categories] = await Promise.all([
    getPlantById(id),
    getCategories(),
  ])

  if (!plant) notFound()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Editar Planta</h1>
        <p className="text-muted-foreground">Modifica los datos de {plant.name}.</p>
      </div>
      <PlantForm initialData={plant} categories={categories} />
    </div>
  )
}
