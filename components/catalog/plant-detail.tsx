import Image from "next/image"
import { MessageCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import type { Plant } from "@/types/plant"

const WHATSAPP_NUMBER = "50660708608"
const SITE_URL = "https://leaf-log-zeta.vercel.app"

function whatsappUrl(plantName: string, slug: string) {
  const plantUrl = `${SITE_URL}/plantas/${slug}`
  const text = encodeURIComponent(
    `Hola, quiero saber más información sobre ${plantName}, la vi en el sitio web: ${plantUrl}`
  )
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`
}


const lightLabels: Record<Plant["light"], string> = {
  "pleno-sol": "Pleno sol",
  "sombra-parcial": "Sombra parcial",
  sombra: "Sombra",
}

const wateringLabels: Record<Plant["watering"], string> = {
  diario: "Diario",
  semanal: "Semanal",
  quincenal: "Quincenal",
  mensual: "Mensual",
}

export function PlantDetail({ plant }: { plant: Plant }) {
  return (
    <article className="space-y-6">
      {/* Mobile: stacked | md+: side by side */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Imagen */}
        <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
          {plant.image_url ? (
            <Image
              src={plant.image_url}
              alt={plant.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-8xl">
              🌿
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col gap-4">
          <div>
            <h1 className="text-3xl font-bold">{plant.name}</h1>
            <p className="mt-1 italic text-muted-foreground">
              {plant.scientific_name}
            </p>
          </div>

          <Badge variant="secondary" className="w-fit capitalize">
            {plant.category}
          </Badge>

          <Separator />

          <p className="text-sm leading-relaxed">{plant.description}</p>

          <Separator />

          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <dt className="font-medium text-muted-foreground">Luz</dt>
              <dd>{lightLabels[plant.light]}</dd>
            </div>
            <div>
              <dt className="font-medium text-muted-foreground">Riego</dt>
              <dd>{wateringLabels[plant.watering]}</dd>
            </div>
          </dl>

          <Button
            render={<a href={whatsappUrl(plant.name, plant.slug)} target="_blank" rel="noopener noreferrer" />}
            size="lg"
            className="mt-2 w-full bg-green-600 hover:bg-green-700 text-white"
          >
            <MessageCircle />
            Consultar sobre esta planta
          </Button>
        </div>
      </div>
    </article>
  )
}
