// Las categorías son dinámicas (tabla `categories` en Supabase)
export type LightRequirement = "pleno-sol" | "sombra-parcial" | "sombra"

export type WateringFrequency = "diario" | "semanal" | "quincenal" | "mensual"

export interface Category {
  id: string
  name: string
  created_at: string
}

export interface Plant {
  id: string
  slug: string
  name: string
  scientific_name: string
  category: string   // nombre de la categoría (FK → categories.name)
  description: string
  light: LightRequirement
  watering: WateringFrequency
  image_url: string | null
  created_at: string
  updated_at: string
}

export interface PlantFormValues {
  name: string
  scientific_name: string
  category: string
  description: string
  light: LightRequirement
  watering: WateringFrequency
  image_url?: string
}
