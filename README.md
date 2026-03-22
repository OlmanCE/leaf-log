# LeafLog

Catálogo de plantas construido con Next.js 15, Tailwind CSS v4, shadcn/ui y Supabase.

## Descripción

LeafLog es una aplicación web de catálogo de plantas con dos áreas diferenciadas:

- **Sección pública** — los usuarios pueden explorar, buscar y consultar fichas detalladas de plantas.
- **Panel de administración** (`/admin`) — gestión completa del catálogo: crear, editar y eliminar registros de plantas.

## Stack

| Tecnología | Rol |
|---|---|
| [Next.js 15](https://nextjs.org/) | Framework full-stack (App Router) |
| [Tailwind CSS v4](https://tailwindcss.com/) | Estilos utilitarios |
| [shadcn/ui](https://ui.shadcn.com/) | Componentes de UI accesibles (estilo base-nova) |
| [Supabase](https://supabase.com/) | Base de datos (PostgreSQL), autenticación y storage |

## Diseño Mobile First

La interfaz está diseñada partiendo del viewport móvil como base y escalando hacia pantallas más grandes. Todos los componentes y layouts siguen este enfoque:

- El catálogo usa `grid-cols-1` en base → `sm:grid-cols-2` → `lg:grid-cols-3`
- El sidebar del admin está `hidden md:flex`; en móvil se accede via Sheet (drawer)
- Los paddings del contenedor escalan `px-4` → `md:px-6` → `lg:px-8`

## Estructura del proyecto

```
leaf-log/
├── app/
│   ├── layout.tsx               # Root layout (ThemeProvider, Sonner)
│   ├── globals.css              # Tailwind v4 + tokens CSS de shadcn/ui
│   ├── not-found.tsx            # 404 global
│   ├── error.tsx                # Error boundary global
│   ├── (public)/                # Sección pública del catálogo
│   │   ├── layout.tsx           # Header + Footer
│   │   ├── page.tsx             # / — Catálogo
│   │   └── plantas/[slug]/      # Detalle de planta
│   └── (admin)/                 # Panel de administración
│       ├── layout.tsx           # AdminSidebar + AdminTopbar
│       └── admin/               # /admin — Dashboard y gestión
├── components/
│   ├── ui/                      # shadcn/ui (base-nova)
│   ├── shared/                  # Header, Footer, AdminSidebar, ThemeToggle...
│   ├── catalog/                 # PlantGrid, PlantCard, SearchBar...
│   └── admin/                   # PlantForm, PlantTable, StatsCard...
├── lib/
│   ├── utils.ts                 # cn() helper
│   └── supabase/                # Clientes y queries (stubs listos para conectar)
├── types/
│   ├── plant.ts                 # Interfaces Plant, PlantFormValues...
│   └── supabase.ts              # Placeholder para tipos generados por Supabase CLI
└── middleware.ts                # Stub para Supabase session refresh
```

## Primeros pasos

### Requisitos

- Node.js 18+
- Una cuenta y proyecto en [Supabase](https://supabase.com/)

### Instalación

```bash
git clone https://github.com/tu-usuario/leaf-log.git
cd leaf-log
npm install
```

### Variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key
```

### Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Rutas principales

| Ruta | Descripción |
|---|---|
| `/` | Catálogo público de plantas |
| `/plantas/[slug]` | Ficha detallada de una planta |
| `/admin` | Dashboard del panel de administración |
| `/admin/plantas` | Lista de plantas con edición y eliminación |
| `/admin/plantas/nueva` | Crear nueva planta |
| `/admin/plantas/[id]` | Editar planta existente |

## Licencia

MIT
