import Link from "next/link"
import { Leaf } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t py-6 md:py-8">
      <div className="container mx-auto px-4 md:px-6">
        {/* Mobile: stacked | md+: row */}
        <div className="flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex items-center gap-2 font-semibold">
            <Leaf className="h-4 w-4 text-primary" />
            LeafLog
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} LeafLog. Todos los derechos reservados.
          </p>
          <nav className="flex gap-4 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Catálogo</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
