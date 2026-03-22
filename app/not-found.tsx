import Link from "next/link"
import { buttonVariants } from "@/components/ui/button-variants"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 text-center">
      <span className="text-6xl">🌿</span>
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-muted-foreground max-w-sm">
        Esta página no existe. Puede que la planta que buscas no esté en nuestro catálogo.
      </p>
      <Link href="/" className={buttonVariants()}>Volver al catálogo</Link>
    </div>
  )
}
