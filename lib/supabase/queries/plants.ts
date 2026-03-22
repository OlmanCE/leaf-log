import { createClient } from "@/lib/supabase/server"
import type { Plant } from "@/types/plant"

export async function getPlants(): Promise<Plant[]> {
  const supabase = await createClient()
  const { data } = await supabase
    .from("plants")
    .select("*")
    .order("name")
  return (data ?? []) as Plant[]
}

export async function getPlantBySlug(slug: string): Promise<Plant | null> {
  const supabase = await createClient()
  const { data } = await supabase
    .from("plants")
    .select("*")
    .eq("slug", slug)
    .single()
  return data as Plant | null
}

export async function getPlantById(id: string): Promise<Plant | null> {
  const supabase = await createClient()
  const { data } = await supabase
    .from("plants")
    .select("*")
    .eq("id", id)
    .single()
  return data as Plant | null
}

export async function getPlantStats() {
  const supabase = await createClient()
  const startOfMonth = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    1
  ).toISOString()

  const [{ count: total }, { count: addedThisMonth }] = await Promise.all([
    supabase.from("plants").select("*", { count: "exact", head: true }),
    supabase
      .from("plants")
      .select("*", { count: "exact", head: true })
      .gte("created_at", startOfMonth),
  ])

  return {
    total: total ?? 0,
    addedThisMonth: addedThisMonth ?? 0,
  }
}
