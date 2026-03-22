import { PlantCard } from "@/components/catalog/plant-card"
import type { Plant } from "@/types/plant"

export function PlantGrid({ plants }: { plants: Plant[] }) {
  if (plants.length === 0) {
    return (
      <div className="py-16 text-center text-muted-foreground">
        <p className="text-lg">No se encontraron plantas.</p>
        <p className="text-sm">Prueba ajustando los filtros de búsqueda.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {plants.map((plant) => (
        <PlantCard key={plant.id} plant={plant} />
      ))}
    </div>
  )
}
