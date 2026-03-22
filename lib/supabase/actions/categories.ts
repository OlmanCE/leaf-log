"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/lib/supabase/server"

export async function createCategoryAction(name: string) {
  const supabase = await createClient()

  const { error } = await supabase
    .from("categories")
    .insert({ name: name.trim() })

  if (error) {
    return {
      error: error.code === "23505"
        ? "Esa categoría ya existe."
        : error.message,
    }
  }

  revalidatePath("/admin/categorias")
  revalidatePath("/admin/plantas/nueva")
}

export async function updateCategoryAction(id: string, name: string) {
  const supabase = await createClient()

  const { error } = await supabase
    .from("categories")
    .update({ name: name.trim() })
    .eq("id", id)

  if (error) {
    return {
      error: error.code === "23505"
        ? "Esa categoría ya existe."
        : error.message,
    }
  }

  revalidatePath("/admin/categorias")
  revalidatePath("/admin/plantas")
  revalidatePath("/")
}

export async function deleteCategoryAction(id: string) {
  const supabase = await createClient()

  const { error } = await supabase
    .from("categories")
    .delete()
    .eq("id", id)

  if (error) {
    return {
      error: error.code === "23503"
        ? "No se puede eliminar: hay plantas usando esta categoría."
        : error.message,
    }
  }

  revalidatePath("/admin/categorias")
  revalidatePath("/admin/plantas/nueva")
}
