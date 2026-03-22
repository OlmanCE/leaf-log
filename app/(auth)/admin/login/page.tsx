import type { Metadata } from "next"
import { Leaf } from "lucide-react"
import { LoginForm } from "@/components/auth/login-form"

export const metadata: Metadata = {
  title: "Acceso — LeafLog Admin",
}

export default function AdminLoginPage() {
  return (
    <div className="w-full max-w-sm space-y-6">
      <div className="text-center">
        <div className="mb-4 flex justify-center">
          <Leaf className="h-10 w-10 text-primary" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">LeafLog Admin</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Inicia sesión para gestionar el catálogo.
        </p>
      </div>
      <div className="rounded-xl border bg-card p-6 shadow-sm">
        <LoginForm />
      </div>
    </div>
  )
}
