import { createClient } from "@/lib/supabase/server"
import type { Category } from "@/types/plant"

export async function getCategories(): Promise<Category[]> {
  const supabase = await createClient()
  const { data } = await supabase
    .from("categories")
    .select("*")
    .order("name")
  return data ?? []
}

export async function getCategoryCount(): Promise<number> {
  const supabase = await createClient()
  const { count } = await supabase
    .from("categories")
    .select("*", { count: "exact", head: true })
  return count ?? 0
}
