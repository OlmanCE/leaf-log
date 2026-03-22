"use client"

import { useState, useMemo } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { PlantGrid } from "@/components/catalog/plant-grid"
import type { Plant, Category } from "@/types/plant"

interface CatalogClientProps {
  plants: Plant[]
  categories: Category[]
}

export function CatalogClient({ plants, categories }: CatalogClientProps) {
  const [query, setQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return plants.filter((p) => {
      const matchesCategory = activeCategory === null || p.category === activeCategory
      const matchesQuery = q === "" || p.name.toLowerCase().includes(q)
      return matchesCategory && matchesQuery
    })
  }, [plants, query, activeCategory])

  return (
    <div className="space-y-4">
      {/* Barra de búsqueda */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Buscar plantas..."
          className="pl-9"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {/* Filtros de categoría */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        <Badge
          variant={activeCategory === null ? "default" : "outline"}
          className="cursor-pointer whitespace-nowrap"
          onClick={() => setActiveCategory(null)}
        >
          Todas
        </Badge>
        {categories.map((cat) => (
          <Badge
            key={cat.id}
            variant={activeCategory === cat.name ? "default" : "outline"}
            className="cursor-pointer whitespace-nowrap"
            onClick={() => setActiveCategory(cat.name)}
          >
            {cat.name}
          </Badge>
        ))}
      </div>

      {/* Resultado */}
      <PlantGrid plants={filtered} />
    </div>
  )
}
