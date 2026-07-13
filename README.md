# SmartLiquor ERP — Frontend

Frontend de SmartLiquor ERP: panel de administración interno **y** tienda en línea pública para
clientes, sobre React 19 + TypeScript estricto + Vite + Tailwind CSS v4 + shadcn/ui, conforme a
FADS-001..005, FDS-002 y el Frontend Master Prompt del proyecto.

Este repositorio es una de las tres piezas del proyecto SmartLiquor:

| Repositorio | Rol |
|---|---|
| [Backend](https://github.com/Kevinsierra1/Backend_Proyecto_IA.git) | API REST (.NET 10) que este frontend consume |
| **Frontend** (este repositorio) | Panel de administración + tienda en línea |
| [ChatBot](https://github.com/PaulaV09/ChatBotSmartLiquor.git) | Asistente conversacional embebido en la tienda (`ChatWidget`) |

---

## Módulos implementados

**Panel de administración** (`AuthGuard` + `DashboardLayout`, requiere sesión de empleado):

- **Dashboard** (`/`) — KPIs y gráficos generales.
- **Catálogo**: Productos (`/catalog/products` — listado, crear/editar, detalle, imágenes),
  Categorías, Marcas, Unidades e Impuestos (`/catalog/{categories,brands,units,taxes}` — CRUD).
- **Inventario** (`/inventory/{stock,movements,kardex,lots,adjustments,locations}`) — existencias con
  KPIs y gráfico, Kardex, movimientos, lotes con alerta de vencimiento, ajustes con resumen de
  impacto, ubicaciones/bodegas.
- **Compras** (`/purchases/{orders,receptions,returns}`) — dashboard con KPIs, órdenes con formulario
  de líneas editable, aprobar/cancelar/registrar recepción, recepciones y devoluciones.
- **Ventas** (`/sales`) — listado con filtros por estado/origen/método de pago, detalle de venta con
  historial de auditoría, **"Confirmar y cobrar"** para pedidos en línea/chatbot pendientes de pago,
  cotizaciones (`/sales/quotes`, convertibles a venta) y devoluciones.
- **Punto de venta / POS** (`/sales/pos`, layout dedicado a pantalla completa) — carrito, búsqueda
  por código de barras, pagos divididos por múltiples métodos, ventas suspendidas, recibo imprimible.
- **Clientes** y **Proveedores** (`/customers`, `/suppliers`) — CRUD con direcciones/contactos.
- **Facturación** (`/billing/{invoices,credit-notes,debit-notes}`) — reenvío de factura en PDF y por
  correo electrónico.
- **Pagos** (`/payments/{methods,collections}`) — métodos de pago configurables, recaudos.
- **Reportes** (`/reports`) — ventas, inventario, compras.
- **Administración** (`/admin/{users,roles,permissions,audit,settings}`) — usuarios, roles y permisos
  granulares, auditoría de cambios, configuración global.

**Tienda en línea pública** (`/tienda`, `StorefrontLayout`, identidad de cliente separada de la de
empleados):

- Catálogo público (`/tienda`, `/tienda/productos/:id`) y carrito 100% del lado del cliente
  (persistido en `localStorage`, se convierte en venta real solo al confirmar el pedido).
- Registro/login de cliente (`/tienda/registro`, `/tienda/login`) — checkout y pedidos requieren
  sesión (`CustomerAuthGuard`), el resto es de navegación libre.
- Checkout con pickup/domicilio y preferencia de método de pago (`/tienda/checkout`), confirmación e
  historial de pedidos (`/tienda/pedidos`).
- **Widget de chat** (`ChatWidget`, flotante en toda la tienda) conectado al microservicio del
  chatbot — recomendaciones, búsqueda de productos, compra conversacional y consulta de pedidos
  propios en lenguaje natural.

---

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · shadcn/ui · Radix UI · React Router v7 · TanStack
Query · TanStack Table · Zustand · React Hook Form · Zod · Axios · Lucide React · Framer Motion ·
Recharts · date-fns · Sonner (notificaciones) · cmdk (paleta de comandos)

## Scripts

```bash
pnpm install       # instalar dependencias
pnpm dev           # servidor de desarrollo (http://localhost:5173)
pnpm build         # typecheck (tsc -b) + build de producción
pnpm preview       # previsualizar el build
pnpm lint          # ESLint, cero warnings tolerados
pnpm format        # Prettier (escribe)
pnpm format:check  # Prettier (solo verifica)
```

Este proyecto no tiene una suite de pruebas automatizadas propia — se verifica con `pnpm build` +
`pnpm lint` antes de cada cambio.

## Variables de entorno

Copiar `.env.example` a `.env`:

```bash
VITE_API_BASE_URL=http://localhost:8080/api/v1
```

Debe apuntar al backend corriendo (ver su propio README para levantarlo vía Docker Compose).

## Estructura

```
src/
  assets/          Imágenes y estáticos
  components/ui/   Primitivos shadcn/ui (Button, Input, Dialog, Table...)
  layouts/         AuthLayout, DashboardLayout, POSLayout, StorefrontLayout, BlankLayout, ErrorLayout
  lib/             utilidades de bajo nivel (cn)
  modules/         Módulos por funcionalidad — ver "Módulos implementados" arriba
  router/          Configuración de React Router, guards (AuthGuard/GuestGuard/CustomerAuthGuard)
  services/        Cliente HTTP (Axios) y QueryClient (TanStack Query)
  shared/          Todo lo reutilizable entre módulos (catálogo CDS-001):
    charts/        ChartCard — wrapper para gráficos (Recharts)
    components/    data-display (KpiCard, StatCard, ProgressCard, Timeline),
                   feedback (EmptyState, Skeletons, LoadingOverlay, ImageViewer)
                   y decorative (BottlePattern, LiquorHeroIllustration — fondos/figuras temáticas)
    dialogs/       Modal, Drawer (desktop lateral / mobile bottom sheet), ConfirmDialog
    forms/fields/  Campos RHF + Zod: Text, Password, Number, Textarea, Select, MultiSelect,
                   Checkbox, Switch, RadioGroup, Money, Percentage, Phone, Barcode,
                   Date, DateRange
    hooks/         useDebounce, useMediaQuery, useDisclosure, useTheme
    inputs/        SearchBar, Combobox, MultiSelect, DatePicker, DateRangePicker
    layout/        Sidebar, Topbar, PageHeader, Content, Footer
    navigation/    AppBreadcrumb, CommandPalette, ActionsDropdown, nav-config
    store/         Zustand: auth (empleados), customerAuth (clientes, separado),
                   cart (carrito de la tienda), chat (conversación del chatbot, no persistido
                   a propósito — evita que dos clientes distintos vean el mismo chat), theme, sidebar
    table/         DataTable genérico (TanStack Table)
    upload/        FileUploader (drag & drop, preview, progreso)
  styles/          globals.css — tokens del Design System (FADS-001)
  types/           Tipos compartidos (API, etc.)
  utils/           Utilidades compartidas (ApiError, currency, format-bytes, download-blob...)
```

Cada componente de `shared/` sigue la convención `Component.tsx` + `Component.types.ts` + `index.ts`
(CDS-001), con JSDoc en el export documentando su propósito y cuándo preferirlo sobre variantes
cercanas.

Cada módulo de negocio sigue la convención `pages/ components/ hooks/ schemas/ services/ types/
routes.tsx index.ts` y registra sus rutas en `router/index.tsx` sin modificar la arquitectura base.

## Convenciones

- Alias de imports: `@/*` → `src/*`.
- Flujo de datos: `Page → Hook → Service → Axios → Backend`. Las páginas nunca consumen Axios
  directamente.
- Estado de servidor: siempre TanStack Query. Zustand solo para usuario, autenticación, tema, sidebar,
  carrito y preferencias — nunca datos de negocio que vengan del servidor.
- Formularios: siempre React Hook Form + Zod, mediante los campos de `shared/forms/fields`.
- Tablas: siempre `shared/table/DataTable`, nunca implementaciones nuevas. Para listados de negocio
  con datos paginados en el servidor, usar las props `serverPagination` + `manualFiltering` (ver
  `modules/products/pages/ProductsListPage.tsx`). Para resaltar filas según su estado (ej. lotes por
  vencer), usar `getRowClassName` (ver `modules/inventory/pages/LotsPage.tsx`).
- Componentes: revisar `shared/` antes de crear uno nuevo.
- Enums: `tsconfig` tiene `erasableSyntaxOnly`, que prohíbe `enum` de TypeScript. Usar el patrón
  const-object + tipo derivado (ver `modules/products/types/product.types.ts`).
- Estado de filtros de listados: persistir en la URL vía `useSearchParams` (ver
  `modules/products/hooks/use-product-query-params.ts`), nunca en estado local que se pierda al
  navegar al detalle.
- Autenticación de cliente vs. empleado: son dos identidades completamente separadas
  (`auth.store.ts` vs. `customerAuth.store.ts`, dos guards distintos) — un empleado puede tener
  sesión abierta en el panel y en la tienda al mismo tiempo sin que se pisen entre sí.