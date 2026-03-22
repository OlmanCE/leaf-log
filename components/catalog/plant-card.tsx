import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Plant } from "@/types/plant"

export function PlantCard({ plant }: { plant: Plant }) {
  return (
    <Link href={`/plantas/${plant.slug}`} className="group">
      <Card className="h-full overflow-hidden transition-shadow hover:shadow-md">
        <div className="relative aspect-square bg-muted">
          {plant.image_url ? (
            <Image
              src={plant.image_url}
              alt={plant.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              unoptimized={!plant.image_url.includes("supabase.co")}
            />
          ) : (
            <div className="flex h-full items-center justify-center text-5xl text-muted-foreground">
              🌿
            </div>
          )}
        </div>

        <CardContent className="p-4">
          <h2 className="font-semibold leading-tight">{plant.name}</h2>
          <p className="mt-1 text-sm italic text-muted-foreground">
            {plant.scientific_name}
          </p>
        </CardContent>

        <CardFooter className="px-4 pb-4">
          <Badge variant="secondary">{plant.category}</Badge>
        </CardFooter>
      </Card>
    </Link>
  )
}
