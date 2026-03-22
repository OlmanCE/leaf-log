import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { PlantDetail } from "@/components/catalog/plant-detail"
import { getPlantBySlug } from "@/lib/supabase/queries/plants"

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const plant = await getPlantBySlug(slug)
  if (!plant) return { title: "Planta no encontrada" }
  return { title: plant.name }
}

export default async function PlantDetailPage({ params }: Props) {
  const { slug } = await params
  const plant = await getPlantBySlug(slug)
  if (!plant) notFound()

  return <PlantDetail plant={plant} />
}
