"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { generateSlug } from "@/lib/utils"
import type { PlantFormValues } from "@/types/plant"

export async function createPlantAction(data: PlantFormValues) {
  const supabase = await createClient()

  const slug = generateSlug(data.name)

  const { error } = await supabase.from("plants").insert({
    slug,
    name: data.name,
    scientific_name: data.scientific_name,
    category: data.category,
    description: data.description,
    light: data.light,
    watering: data.watering,
    image_url: data.image_url || null,
  })

  if (error) {
    return { error: error.code === "23505"
      ? "Ya existe una planta con ese nombre."
      : error.message
    }
  }

  revalidatePath("/admin/plantas")
  revalidatePath("/")
  redirect("/admin/plantas")
}

export async function updatePlantAction(id: string, data: PlantFormValues) {
  const supabase = await createClient()

  const { error } = await supabase
    .from("plants")
    .update({
      name: data.name,
      scientific_name: data.scientific_name,
      category: data.category,
      description: data.description,
      light: data.light,
      watering: data.watering,
      image_url: data.image_url || null,
    })
    .eq("id", id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/admin/plantas")
  revalidatePath("/")
  redirect("/admin/plantas")
}

export async function deletePlantAction(id: string) {
  const supabase = await createClient()

  const { error } = await supabase.from("plants").delete().eq("id", id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/admin/plantas")
  revalidatePath("/")
}
