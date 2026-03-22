"use client"

import { Badge } from "@/components/ui/badge"
import type { Category } from "@/types/plant"

interface FilterPanelProps {
  categories: Category[]
}

export function FilterPanel({ categories }: FilterPanelProps) {
  // TODO: conectar con URL search params para filtrar
  const active = "todas"

  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      <Badge
        variant={active === "todas" ? "default" : "outline"}
        className="cursor-pointer whitespace-nowrap"
      >
        Todas
      </Badge>
      {categories.map((cat) => (
        <Badge
          key={cat.id}
          variant={active === cat.name ? "default" : "outline"}
          className="cursor-pointer whitespace-nowrap"
        >
          {cat.name}
        </Badge>
      ))}
    </div>
  )
}
