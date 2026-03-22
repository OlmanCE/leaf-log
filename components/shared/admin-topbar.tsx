import Link from "next/link"
import { Leaf, Menu, LayoutDashboard, Sprout, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LogoutButton } from "@/components/auth/logout-button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/shared/theme-toggle"

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/plantas", label: "Plantas", icon: Sprout },
  { href: "/admin/categorias", label: "Categorías", icon: Tag },
]

export function AdminTopbar() {
  return (
    <header className="flex h-14 items-center border-b bg-background px-4 md:hidden">
      <Sheet>
        <SheetTrigger render={<Button variant="ghost" size="icon" aria-label="Menú admin" />}>
          <Menu className="h-5 w-5" />
        </SheetTrigger>
        <SheetContent side="left">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <Leaf className="h-4 w-4" />
              LeafLog Admin
            </SheetTitle>
          </SheetHeader>
          <nav className="mt-6 flex flex-col gap-2">
            {navItems.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent"
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            ))}
            <Link
              href="/"
              className="mt-4 flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground"
            >
              ← Ver sitio público
            </Link>
            <div className="mt-2">
              <LogoutButton />
            </div>
          </nav>
        </SheetContent>
      </Sheet>

      <Link href="/admin" className="ml-3 flex items-center gap-2 font-bold">
        <Leaf className="h-4 w-4 text-primary" />
        LeafLog Admin
      </Link>

      <div className="ml-auto">
        <ThemeToggle />
      </div>
    </header>
  )
}
