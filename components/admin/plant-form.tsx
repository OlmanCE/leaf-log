"use client"

import { useTransition, useState, useRef } from "react"
import Image from "next/image"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { ImagePlus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { createClient } from "@/lib/supabase/client"
import { createPlantAction, updatePlantAction } from "@/lib/supabase/actions/plants"
import type { Category, Plant, PlantFormValues } from "@/types/plant"

const plantSchema = z.object({
  name: z.string().min(1, "El nombre es obligatorio"),
  scientific_name: z.string().min(1, "El nombre científico es obligatorio"),
  category: z.string().min(1, "La categoría es obligatoria"),
  description: z.string().min(10, "La descripción debe tener al menos 10 caracteres"),
  light: z.enum(["pleno-sol", "sombra-parcial", "sombra"]),
  watering: z.enum(["diario", "semanal", "quincenal", "mensual"]),
})

type FormValues = z.infer<typeof plantSchema>

interface PlantFormProps {
  initialData?: Plant
  categories: Category[]
}

async function uploadImage(file: File): Promise<string | null> {
  const supabase = createClient()
  const ext = file.name.split(".").pop()
  const filename = `plant-${Date.now()}.${ext}`

  const { data, error } = await supabase.storage
    .from("plant-photos")
    .upload(filename, file)

  if (error || !data) return null

  const { data: { publicUrl } } = supabase.storage
    .from("plant-photos")
    .getPublicUrl(data.path)

  return publicUrl
}

export function PlantForm({ initialData, categories }: PlantFormProps) {
  const [isPending, startTransition] = useTransition()
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const currentImageUrl = previewUrl ?? initialData?.image_url ?? null

  const form = useForm<FormValues>({
    resolver: zodResolver(plantSchema),
    defaultValues: {
      name: initialData?.name ?? "",
      scientific_name: initialData?.scientific_name ?? "",
      category: initialData?.category ?? "",
      description: initialData?.description ?? "",
      light: initialData?.light ?? "sombra-parcial",
      watering: initialData?.watering ?? "semanal",
    },
  })

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setImageFile(file)
    setPreviewUrl(URL.createObjectURL(file))
  }

  function handleRemoveImage() {
    setImageFile(null)
    setPreviewUrl(null)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  function onSubmit(values: FormValues) {
    startTransition(async () => {
      let image_url = initialData?.image_url ?? null

      if (imageFile) {
        const uploaded = await uploadImage(imageFile)
        if (!uploaded) {
          toast.error("Error al subir la imagen. Inténtalo de nuevo.")
          return
        }
        image_url = uploaded
      } else if (previewUrl === null && initialData?.image_url) {
        // La imagen fue eliminada manualmente
        image_url = null
      }

      const data: PlantFormValues = { ...values, image_url: image_url ?? undefined }

      const result = initialData
        ? await updatePlantAction(initialData.id, data)
        : await createPlantAction(data)

      if (result?.error) {
        toast.error(result.error)
      }
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-2xl space-y-6">

        {/* Imagen */}
        <div className="space-y-2">
          <p className="text-sm font-medium">Imagen</p>
          {currentImageUrl ? (
            <div className="relative w-48 overflow-hidden rounded-lg border">
              <Image
                src={currentImageUrl}
                alt="Vista previa"
                width={192}
                height={192}
                className="aspect-square object-cover"
                unoptimized={!!previewUrl} // preview local no pasa por Next.js Image
              />
              <button
                type="button"
                onClick={handleRemoveImage}
                className="absolute right-1 top-1 rounded-full bg-black/60 p-1 text-white hover:bg-black/80"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex h-32 w-48 flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <ImagePlus className="h-6 w-6" />
              Subir imagen
            </button>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
          {currentImageUrl && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
            >
              Cambiar imagen
            </Button>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nombre común</FormLabel>
                <FormControl>
                  <Input placeholder="Monstera Deliciosa" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="scientific_name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nombre científico</FormLabel>
                <FormControl>
                  <Input placeholder="Monstera deliciosa" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Descripción</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Describe la planta..."
                  className="min-h-24 resize-y"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Categoría</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.name}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="light"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Luz</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="pleno-sol">Pleno sol</SelectItem>
                    <SelectItem value="sombra-parcial">Sombra parcial</SelectItem>
                    <SelectItem value="sombra">Sombra</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="watering"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Riego</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="diario">Diario</SelectItem>
                    <SelectItem value="semanal">Semanal</SelectItem>
                    <SelectItem value="quincenal">Quincenal</SelectItem>
                    <SelectItem value="mensual">Mensual</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Button type="submit" disabled={isPending}>
          {isPending
            ? "Guardando..."
            : initialData
              ? "Guardar cambios"
              : "Crear planta"}
        </Button>
      </form>
    </Form>
  )
}
