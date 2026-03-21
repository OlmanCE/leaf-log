# LeafLog

Catálogo de plantas construido con Next.js, Tailwind CSS, shadcn/ui y Supabase.

## Descripción

LeafLog es una aplicación web de catálogo de plantas con dos áreas diferenciadas:

- **Sección pública** — los usuarios pueden explorar, buscar y consultar fichas detalladas de plantas.
- **Panel de administración** (`/admin`) — gestión completa del catálogo: crear, editar y eliminar registros de plantas.

## Stack

| Tecnología | Rol |
|---|---|
| [Next.js](https://nextjs.org/) | Framework full-stack (App Router) |
| [Tailwind CSS](https://tailwindcss.com/) | Estilos utilitarios |
| [shadcn/ui](https://ui.shadcn.com/) | Componentes de UI accesibles y personalizables |
| [Supabase](https://supabase.com/) | Base de datos (PostgreSQL), autenticación y storage |

## Diseño Mobile First

La interfaz está diseñada partiendo del viewport móvil como base y escalando hacia pantallas más grandes. Todos los componentes y layouts siguen este enfoque.

## Estructura del proyecto

```
leaf-log/
├── app/
│   ├── (public)/        # Rutas públicas del catálogo
│   └── admin/           # Panel de administración (protegido)
├── components/
│   └── ui/              # Componentes shadcn/ui
├── lib/
│   └── supabase/        # Cliente y helpers de Supabase
└── public/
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
| `/admin` | Panel de administración (requiere autenticación) |
| `/admin/plantas/nueva` | Crear nueva planta |
| `/admin/plantas/[id]` | Editar planta existente |

## Licencia

MIT
