"use client"

import { useTransition } from "react"
import Link from "next/link"
import { toast } from "sonner"
import { buttonVariants } from "@/components/ui/button-variants"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { ConfirmDeleteDialog } from "@/components/admin/confirm-delete-dialog"
import { deletePlantAction } from "@/lib/supabase/actions/plants"
import type { Plant } from "@/types/plant"
import { Edit } from "lucide-react"

export function PlantTable({ plants }: { plants: Plant[] }) {
  const [isPending, startTransition] = useTransition()

  function handleDelete(id: string) {
    startTransition(async () => {
      const result = await deletePlantAction(id)
      if (result?.error) {
        toast.error("Error al eliminar la planta")
      }
    })
  }

  if (plants.length === 0) {
    return (
      <div className="rounded-lg border py-12 text-center text-muted-foreground">
        No hay plantas en el catálogo.
      </div>
    )
  }

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nombre</TableHead>
            <TableHead className="hidden sm:table-cell">Categoría</TableHead>
            <TableHead className="hidden md:table-cell">Actualizada</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {plants.map((plant) => (
            <TableRow key={plant.id} aria-disabled={isPending}>
              <TableCell>
                <div>
                  <p className="font-medium">{plant.name}</p>
                  <p className="text-sm italic text-muted-foreground">
                    {plant.scientific_name}
                  </p>
                </div>
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                <Badge variant="secondary">{plant.category}</Badge>
              </TableCell>
              <TableCell className="hidden text-sm text-muted-foreground md:table-cell">
                {new Date(plant.updated_at).toLocaleDateString("es")}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <Link
                    href={`/admin/plantas/${plant.id}`}
                    className={buttonVariants({ variant: "ghost", size: "sm" })}
                  >
                    <Edit className="h-4 w-4" />
                    <span className="sr-only">Editar</span>
                  </Link>
                  <ConfirmDeleteDialog
                    plantName={plant.name}
                    onConfirm={() => handleDelete(plant.id)}
                  />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
