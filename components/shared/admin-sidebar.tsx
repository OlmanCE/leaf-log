import Link from "next/link"
import { Leaf, LayoutDashboard, Sprout, Tag } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { LogoutButton } from "@/components/auth/logout-button"

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/plantas", label: "Plantas", icon: Sprout },
  { href: "/admin/categorias", label: "Categorías", icon: Tag },
]

export function AdminSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r bg-sidebar md:flex">
      {/* Logo */}
      <div className="flex h-14 items-center gap-2 border-b px-4 font-bold">
        <Leaf className="h-5 w-5 text-primary" />
        LeafLog Admin
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 p-3">
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        ))}
      </nav>

      <div className="mt-auto p-3">
        <Separator className="mb-3" />
        <Link
          href="/"
          className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground"
        >
          ← Ver sitio público
        </Link>
        <LogoutButton />
      </div>
    </aside>
  )
}
