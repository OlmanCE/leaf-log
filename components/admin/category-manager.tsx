"use client"

import { useTransition, useState, useRef } from "react"
import { toast } from "sonner"
import { Pencil, Trash2, Check, X, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  createCategoryAction,
  updateCategoryAction,
  deleteCategoryAction,
} from "@/lib/supabase/actions/categories"
import type { Category } from "@/types/plant"

export function CategoryManager({ categories }: { categories: Category[] }) {
  const [isPending, startTransition] = useTransition()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editValue, setEditValue] = useState("")
  const [newName, setNewName] = useState("")
  const newInputRef = useRef<HTMLInputElement>(null)

  function startEdit(cat: Category) {
    setEditingId(cat.id)
    setEditValue(cat.name)
  }

  function cancelEdit() {
    setEditingId(null)
    setEditValue("")
  }

  function handleUpdate(id: string) {
    if (!editValue.trim()) return
    startTransition(async () => {
      const result = await updateCategoryAction(id, editValue)
      if (result?.error) {
        toast.error(result.error)
      } else {
        setEditingId(null)
      }
    })
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      const result = await deleteCategoryAction(id)
      if (result?.error) toast.error(result.error)
    })
  }

  function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    if (!newName.trim()) return
    startTransition(async () => {
      const result = await createCategoryAction(newName)
      if (result?.error) {
        toast.error(result.error)
      } else {
        setNewName("")
        newInputRef.current?.focus()
      }
    })
  }

  return (
    <div className="space-y-6">
      {/* Lista */}
      <div className="rounded-lg border">
        {categories.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted-foreground">
            No hay categorías. Crea la primera abajo.
          </p>
        ) : (
          <ul className="divide-y">
            {categories.map((cat) => (
              <li key={cat.id} className="flex items-center gap-3 px-4 py-3">
                {editingId === cat.id ? (
                  <>
                    <Input
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleUpdate(cat.id)
                        if (e.key === "Escape") cancelEdit()
                      }}
                      className="h-8 max-w-xs"
                      autoFocus
                      disabled={isPending}
                    />
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8 shrink-0 text-green-600"
                      onClick={() => handleUpdate(cat.id)}
                      disabled={isPending}
                    >
                      <Check className="h-4 w-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8 shrink-0"
                      onClick={cancelEdit}
                      disabled={isPending}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </>
                ) : (
                  <>
                    <span className="flex-1 text-sm font-medium">{cat.name}</span>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8 shrink-0"
                      onClick={() => startEdit(cat)}
                      disabled={isPending}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger
                        render={
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-8 w-8 shrink-0 text-destructive hover:text-destructive"
                            disabled={isPending}
                          />
                        }
                      >
                        <Trash2 className="h-4 w-4" />
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>¿Eliminar categoría?</AlertDialogTitle>
                          <AlertDialogDescription>
                            Estás a punto de eliminar <strong>{cat.name}</strong>.
                            No podrás eliminarla si hay plantas que la usan.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancelar</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDelete(cat.id)}>
                            Eliminar
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Formulario nueva categoría */}
      <form onSubmit={handleCreate} className="flex gap-2">
        <Input
          ref={newInputRef}
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Nueva categoría..."
          className="max-w-xs"
          disabled={isPending}
        />
        <Button type="submit" disabled={isPending || !newName.trim()}>
          <Plus className="mr-2 h-4 w-4" />
          Añadir
        </Button>
      </form>
    </div>
  )
}
