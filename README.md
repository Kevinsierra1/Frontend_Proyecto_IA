# SmartLiquor ERP — Frontend

Base del frontend de SmartLiquor ERP. Arquitectura Feature-Based sobre React 19, TypeScript estricto, Vite, Tailwind CSS v4 y shadcn/ui, conforme a FADS-001..005, FDS-002 y el Frontend Master Prompt.

La estructura base incluye: sistema de diseño, layouts, rutas, autenticación, DataTable, formularios y componentes compartidos. Los módulos de negocio se implementan uno por uno sobre esta base.

**Módulos implementados:**
- Productos (`/catalog/products` — listado, crear/editar por tabs, detalle, importar/exportar).
- Inventario (`/inventory/{stock,movements,kardex,lots,adjustments,locations}` — existencias con KPIs y gráfico, Kardex, movimientos, lotes con alerta de vencimiento, ajustes con resumen de impacto, ubicaciones).
- Compras (`/purchases/{orders,receptions,returns}` — dashboard con KPIs y gráfico, órdenes con formulario de 4 secciones y línea de productos editable (useFieldArray), detalle con aprobar/cancelar/registrar recepción, recepciones y devoluciones).

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · shadcn/ui · Radix UI · React Router v7 · TanStack Query · TanStack Table · Zustand · React Hook Form · Zod · Axios · Lucide React · Framer Motion

## Scripts

```bash
pnpm install       # instalar dependencias
pnpm dev           # servidor de desarrollo
pnpm build         # typecheck + build de producción
pnpm preview       # previsualizar el build
pnpm lint          # ESLint
pnpm format        # Prettier (escribe)
pnpm format:check  # Prettier (solo verifica)
```

Copia `.env.example` a `.env` y ajusta `VITE_API_BASE_URL` apuntando al backend.

## Estructura

```
src/
  assets/          Imágenes y estáticos
  components/ui/   Primitivos shadcn/ui (Button, Input, Dialog, Table...)
  layouts/         AuthLayout, DashboardLayout, BlankLayout, ErrorLayout
  lib/             utilidades de bajo nivel (cn)
  modules/         Módulos por funcionalidad (auth, dashboard, errors, ...)
  router/          Configuración de React Router, guards (AuthGuard/GuestGuard)
  services/        Cliente HTTP (Axios) y QueryClient (TanStack Query)
  shared/          Todo lo reutilizable entre módulos (catálogo CDS-001):
    charts/        ChartCard — wrapper para gráficos (Recharts)
    components/    data-display (KpiCard, StatCard, ProgressCard, Timeline)
                   y feedback (EmptyState, Skeletons, LoadingOverlay, ImageViewer)
    dialogs/       Modal, Drawer (desktop lateral / mobile bottom sheet), ConfirmDialog
    forms/fields/  Campos RHF + Zod: Text, Password, Textarea, Select, MultiSelect,
                   Checkbox, Switch, RadioGroup, Money, Percentage, Phone, Barcode,
                   Date, DateRange
    hooks/         useDebounce, useMediaQuery, useDisclosure, useTheme
    inputs/        SearchBar, Combobox, MultiSelect, DatePicker, DateRangePicker
    layout/        Sidebar, Topbar, PageHeader, Content, Footer
    navigation/    AppBreadcrumb, CommandPalette, ActionsDropdown, nav-config
    store/         Zustand: auth, theme, sidebar
    table/         DataTable genérico (TanStack Table)
    upload/        FileUploader (drag & drop, preview, progreso)
  styles/          globals.css — tokens del Design System (FADS-001)
  types/           Tipos compartidos (API, etc.)
  utils/           Utilidades compartidas (ApiError, currency, format-bytes...)
```

Cada componente de `shared/` sigue la convención `Component.tsx` + `Component.types.ts` + `index.ts` (CDS-001), con JSDoc en el export documentando su propósito y cuándo preferirlo sobre variantes cercanas.

Cada módulo de negocio sigue la convención `pages/ components/ hooks/ schemas/ services/ types/ routes.tsx index.ts` y registra sus rutas en `router/index.tsx` sin modificar la arquitectura base.

## Convenciones

- Alias de imports: `@/*` → `src/*`.
- Flujo de datos: `Page → Hook → Service → Axios → Backend`. Las páginas nunca consumen Axios directamente.
- Estado de servidor: siempre TanStack Query. Zustand solo para usuario, autenticación, tema, sidebar y preferencias — nunca datos de negocio.
- Formularios: siempre React Hook Form + Zod, mediante los campos de `shared/forms/fields`.
- Tablas: siempre `shared/table/DataTable`, nunca implementaciones nuevas. Para listados de negocio con datos paginados en el servidor, usar las props `serverPagination` + `manualFiltering` (ver `modules/products/pages/ProductsListPage.tsx`). Para resaltar filas según su estado (ej. lotes por vencer), usar `getRowClassName` (ver `modules/inventory/pages/LotsPage.tsx`).
- Componentes: revisar `shared/` antes de crear uno nuevo.
- Enums: `tsconfig` tiene `erasableSyntaxOnly`, que prohíbe `enum` de TypeScript. Usar el patrón const-object + tipo derivado (ver `modules/products/types/product.types.ts`).
- Estado de filtros de listados: persistir en la URL vía `useSearchParams` (ver `modules/products/hooks/use-product-query-params.ts`), nunca en estado local que se pierda al navegar al detalle.
