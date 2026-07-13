# SmartLiquor ERP – Frontend

Frontend desarrollado en React 19 + TypeScript para el sistema **SmartLiquor ERP**. Implementa tanto
el panel de administración interno (productos, inventario, compras, ventas/POS, facturación, pagos,
reportes, administración) como la tienda en línea pública para clientes, consumiendo la API REST del
backend ASP.NET Core y embebiendo el widget del chatbot con IA.

---

## Tabla de contenidos

1. [Descripción general](#descripción-general)
2. [Objetivos](#objetivos)
3. [Tecnologías utilizadas](#tecnologías-utilizadas)
4. [Arquitectura del sistema](#arquitectura-del-sistema)
5. [Estructura del repositorio](#estructura-del-repositorio)
6. [Módulos implementados](#módulos-implementados)
7. [Flujo de navegación](#flujo-de-navegación)
8. [Integración con el backend y el chatbot](#integración-con-el-backend-y-el-chatbot)
9. [Variables de entorno](#variables-de-entorno)
10. [Instalación](#instalación)
11. [Ejecución](#ejecución)
12. [Verificación de calidad](#verificación-de-calidad)
13. [Convenciones del proyecto](#convenciones-del-proyecto)
14. [Decisiones de arquitectura](#decisiones-de-arquitectura)
15. [Supuestos y limitaciones actuales](#supuestos-y-limitaciones-actuales)
16. [Posibles mejoras futuras](#posibles-mejoras-futuras)
17. [Créditos](#créditos)

---

## Descripción general

El **Frontend** es la única interfaz humana del sistema: ni el panel de administración ni la tienda
en línea acceden nunca directamente a la base de datos — todo pasa por la API REST del backend
ASP.NET Core. El chatbot con IA se embebe como un widget flotante dentro de la tienda y conversa con
el cliente en lenguaje natural, pero la compra que finalmente registra pasa por los mismos endpoints
que usaría un empleado desde el POS.

```
Empleado ──────► Panel de administración ───┐
                                              ├──► Backend ASP.NET Core ──► PostgreSQL
Cliente  ──────► Tienda en línea ────────────┤
                        │                    │
                        └──► Chatbot (IA) ───┘
```

---

## Objetivos

Construir una única aplicación React que cubra tanto el panel administrativo interno como la tienda
pública de cara al cliente, reutilizando el mismo sistema de diseño, sin duplicar componentes ni
lógica de datos entre ambos.

- Ofrecer un panel administrativo completo sobre los 7+ contextos de negocio del backend (catálogo,
  inventario, compras, ventas, facturación, pagos, administración).
- Ofrecer una tienda en línea pública con navegación libre y login forzado solo al momento de pagar.
- Mantener una única fuente de verdad de datos de servidor (TanStack Query), sin estado duplicado.
- Reutilizar un catálogo de componentes compartidos (`shared/`) en vez de reconstruir UI por módulo.
- Integrar el chatbot conversacional como una capa adicional sobre el mismo flujo de compra, no como
  un camino paralelo.

---

## Tecnologías utilizadas

| Categoría | Librería / Herramienta | Versión |
|-----------|------------------------|---------|
| Framework UI | React | 19.2.7 |
| Lenguaje | TypeScript | ~6.0.2 |
| Build tool | Vite | 8.1.1 |
| Estilos | Tailwind CSS | 4.3.2 |
| Componentes base | shadcn/ui + Radix UI | — |
| Enrutamiento | React Router | 7.18.1 |
| Estado de servidor | TanStack Query | 5.101.2 |
| Tablas | TanStack Table | 8.21.3 |
| Estado de cliente | Zustand | 5.0.14 |
| Formularios | React Hook Form + Zod | 7.81.0 / 4.4.3 |
| Cliente HTTP | Axios | 1.18.1 |
| Gráficos | Recharts | 3.9.2 |
| Iconos | Lucide React | 1.23.0 |
| Animaciones | Framer Motion | 12.42.2 |
| Fechas | date-fns | 4.4.0 |
| Notificaciones | Sonner | 2.0.7 |
| Linter / Formateador | ESLint + Prettier | 10.6.0 / 3.9.4 |

---

## Arquitectura del sistema

### Flujo de datos

```mermaid
graph LR
    Page["Página (pages/)"] --> Hook["Hook (hooks/, TanStack Query)"]
    Hook --> Service["Service (services/)"]
    Service --> Http["Cliente HTTP (Axios)"]
    Http --> Api["Backend ASP.NET Core"]
```

Las páginas **nunca** llaman a Axios directamente — siempre pasan por un hook de TanStack Query que
llama a un service. Esto es lo que permite invalidar/refrescar datos de forma consistente en todo el
panel sin lógica repetida en cada página.

### Organización por módulos (feature-based)

| Capa | Carpeta | Responsabilidad |
|------|---------|------------------|
| **Rutas** | `router/` | Árbol de rutas de React Router, guards (`AuthGuard`, `GuestGuard`, `CustomerAuthGuard`) |
| **Layouts** | `layouts/` | Cascarones visuales por zona (admin, POS, tienda, auth, error) |
| **Módulos** | `modules/<nombre>/` | Un módulo de negocio completo: `pages/ components/ hooks/ schemas/ services/ types/ routes.tsx` |
| **Compartido** | `shared/` | Todo lo reutilizable entre módulos — componentes, formularios, tablas, stores, hooks |
| **UI base** | `components/ui/` | Primitivos shadcn/ui sin lógica de negocio |
| **Servicios globales** | `services/` | Instancia de Axios + interceptores, QueryClient de TanStack Query |

---

## Estructura del repositorio

```
Frontend_Proyecto_IA/
│
├── src/
│   ├── assets/            # Imágenes y estáticos
│   ├── components/ui/     # Primitivos shadcn/ui (Button, Input, Dialog, Table...)
│   ├── layouts/           # AuthLayout, DashboardLayout, POSLayout, StorefrontLayout,
│   │                      #   BlankLayout, ErrorLayout
│   ├── lib/               # Utilidades de bajo nivel (cn)
│   ├── modules/           # Un módulo por dominio de negocio — ver "Módulos implementados"
│   ├── router/            # Configuración de rutas + guards
│   ├── services/          # Cliente HTTP (Axios) y QueryClient (TanStack Query)
│   ├── shared/
│   │   ├── charts/        # ChartCard — wrapper de Recharts
│   │   ├── components/    # data-display, feedback, decorative (fondos/figuras temáticas)
│   │   ├── dialogs/       # Modal, Drawer, ConfirmDialog
│   │   ├── forms/fields/  # Campos RHF + Zod (Text, Money, Percentage, Barcode, Date...)
│   │   ├── hooks/         # useDebounce, useMediaQuery, useDisclosure, useTheme
│   │   ├── inputs/        # SearchBar, Combobox, MultiSelect, DatePicker
│   │   ├── layout/        # Sidebar, Topbar, PageHeader, Content, Footer
│   │   ├── navigation/    # AppBreadcrumb, CommandPalette, nav-config
│   │   ├── store/         # Zustand: auth, customerAuth, cart, chat, theme, sidebar
│   │   └── table/         # DataTable genérico (TanStack Table)
│   ├── styles/            # globals.css — tokens del Design System
│   ├── types/             # Tipos compartidos (API, etc.)
│   └── utils/              # ApiError, currency, format-bytes, download-blob...
│
├── .env.example
├── eslint.config.js
├── vite.config.ts
└── package.json
```

---

## Módulos implementados

**Panel de administración** (`AuthGuard` + `DashboardLayout`, requiere sesión de empleado):

| Módulo | Ruta | Funcionalidad |
|---|---|---|
| Dashboard | `/` | KPIs y gráficos generales |
| Productos | `/catalog/products` | Listado, crear/editar, detalle, imágenes |
| Categorías / Marcas / Unidades / Impuestos | `/catalog/{categories,brands,units,taxes}` | CRUD |
| Inventario | `/inventory/{stock,movements,kardex,lots,adjustments,locations}` | Existencias, Kardex, lotes con alerta de vencimiento, ajustes, ubicaciones |
| Compras | `/purchases/{orders,receptions,returns}` | Órdenes con líneas editables, aprobar/cancelar/recibir, devoluciones |
| Ventas | `/sales` | Listado con filtros por estado/origen/pago, detalle con **"Confirmar y cobrar"**, cotizaciones convertibles |
| POS | `/sales/pos` | Punto de venta a pantalla completa, pagos divididos, ventas suspendidas |
| Clientes / Proveedores | `/customers`, `/suppliers` | CRUD con direcciones/contactos |
| Facturación | `/billing/{invoices,credit-notes,debit-notes}` | Reenvío de factura en PDF y por correo |
| Pagos | `/payments/{methods,collections}` | Métodos de pago, recaudos |
| Reportes | `/reports` | Ventas, inventario, compras |
| Administración | `/admin/{users,roles,permissions,audit,settings}` | Usuarios, roles y permisos, auditoría, configuración |

**Tienda en línea pública** (`/tienda`, `StorefrontLayout`, identidad de cliente separada):

| Página | Ruta | Requiere sesión de cliente |
|---|---|---|
| Catálogo | `/tienda`, `/tienda/productos/:id` | No |
| Carrito | `/tienda/carrito` | No |
| Login / Registro | `/tienda/login`, `/tienda/registro` | No |
| Checkout | `/tienda/checkout` | **Sí** (`CustomerAuthGuard`) |
| Historial de pedidos | `/tienda/pedidos` | **Sí** |
| Confirmación de pedido | `/tienda/pedidos/confirmacion` | **Sí** |

El widget de chat (`ChatWidget`) está disponible en toda la tienda, autenticado o no, y conversa con
el microservicio de chatbot para búsqueda, recomendaciones, compra conversacional y consulta de
pedidos propios.

---

## Flujo de navegación

```mermaid
graph TD
    Root(["/"]) --> AuthGuard{"¿Sesión de empleado?"}
    AuthGuard -->|"Sí"| Dashboard["DashboardLayout\ncatálogo, inventario, ventas, admin..."]
    AuthGuard -->|"Sí"| POS["POSLayout\n/sales/pos"]
    AuthGuard -->|"No"| GuestGuard["GuestGuard"]
    GuestGuard --> AuthLayout["AuthLayout\n/login"]

    Root2(["/tienda"]) --> StorefrontLayout["StorefrontLayout"]
    StorefrontLayout --> Public["Catálogo, carrito, login\n(navegación libre)"]
    StorefrontLayout --> CustomerGuard{"¿Sesión de cliente?"}
    CustomerGuard -->|"Sí"| Checkout["Checkout, pedidos"]
    CustomerGuard -->|"No"| Login["Redirige a /tienda/login"]
```

Las sesiones de empleado (`auth.store`) y de cliente (`customerAuth.store`) son completamente
independientes — un empleado puede tener el panel abierto en una pestaña y la tienda en otra sin que
una sesión invalide la otra.

---

## Integración con el backend y el chatbot

Toda la comunicación con el backend pasa por una única instancia de Axios (`services/http.ts`) con
interceptores para adjuntar el JWT y refrescar el token expirado automáticamente; la tienda usa una
segunda instancia con el token del cliente en vez del de empleado.

| Consumidor | Base URL | Autenticación |
|---|---|---|
| Panel de administración | `VITE_API_BASE_URL` (`/api/v1`) | JWT de empleado (`auth.store`) |
| Tienda en línea | `VITE_API_BASE_URL` (`/api/v1`) | JWT de cliente (`customerAuth.store`), o anónimo para catálogo |
| Widget de chat | URL propia del chatbot | Vía backend — el chatbot nunca es llamado directo desde el navegador para acciones de negocio |

---

## Variables de entorno

Copiar `.env.example` a `.env`:

| Variable | Requerida | Valor por defecto | Descripción |
|---|---|---|---|
| `VITE_API_BASE_URL` | **Sí** | — | URL base del backend (ej. `http://localhost:8080/api/v1`) |

---

## Instalación

### Prerrequisitos

- Node.js 20+ y `pnpm`
- Backend corriendo (ver su propio README para levantarlo vía Docker Compose)

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/Kevinsierra1/Frontend_Proyecto_IA.git
cd Frontend_Proyecto_IA

# 2. Instalar dependencias
pnpm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env con la URL real del backend
```

---

## Ejecución

```bash
pnpm dev
```

Queda disponible en `http://localhost:5173`.

```bash
pnpm build     # typecheck (tsc -b) + build de producción
pnpm preview   # previsualizar el build de producción
```

---

## Verificación de calidad

Este repositorio no tiene una suite de pruebas automatizadas propia — el gate de calidad es
type-check + lint + build limpio antes de cada cambio:

```bash
pnpm build   # tsc -b (cero errores de tipos) + vite build (build de producción real)
pnpm lint    # ESLint, cero warnings tolerados
pnpm format  # Prettier (escribe)
```

---

## Convenciones del proyecto

- Alias de imports: `@/*` → `src/*`.
- Flujo de datos: `Page → Hook → Service → Axios → Backend`. Las páginas nunca consumen Axios
  directamente.
- Estado de servidor: siempre TanStack Query. Zustand solo para usuario, autenticación, tema,
  sidebar, carrito y preferencias — nunca datos de negocio que vengan del servidor.
- Formularios: siempre React Hook Form + Zod, mediante los campos de `shared/forms/fields`.
- Tablas: siempre `shared/table/DataTable`, nunca implementaciones nuevas. Listados con datos
  paginados en el servidor usan las props `serverPagination` + `manualFiltering`.
- Componentes: revisar `shared/` antes de crear uno nuevo.
- Enums: `tsconfig` tiene `erasableSyntaxOnly`, que prohíbe `enum` de TypeScript. Se usa el patrón
  const-object + tipo derivado en su lugar.
- Estado de filtros de listados: se persiste en la URL vía `useSearchParams`, nunca en estado local
  que se pierda al navegar al detalle.

---

## Decisiones de arquitectura

### 1. Feature-based, no layer-based

Cada módulo de negocio (`modules/sales/`, `modules/products/`...) contiene sus propias páginas,
hooks, servicios, esquemas y tipos — no hay una carpeta global `pages/` o `services/` que mezcle
todos los dominios. Solo lo verdaderamente transversal vive en `shared/`.

### 2. Dos identidades de sesión completamente separadas

`auth.store` (empleados) y `customerAuth.store` (clientes) son dos stores Zustand independientes,
con dos guards distintos (`AuthGuard`/`CustomerAuthGuard`) y dos instancias de Axios. Esto evita que
un cambio en el flujo de login de empleados rompa silenciosamente el de clientes, o viceversa.

### 3. El carrito de la tienda vive 100% en el cliente

`cart.store` se persiste en `localStorage` y no tiene ningún concepto equivalente en el backend — se
convierte en una venta real recién al confirmar el pedido en el checkout, nunca antes.

### 4. `chat.store` deliberadamente no persistido

A diferencia de `cart.store`, la conversación del chatbot **no** se guarda en `localStorage` — si se
persistiera, dos clientes distintos usando el mismo navegador (ej. un computador compartido) verían
la conversación del cliente anterior. Se resetea explícitamente al iniciar/cerrar sesión.

### 5. Un único componente `Modal`/`DataTable` para todo el proyecto

Ningún módulo implementa su propio diálogo o tabla desde cero — todos componen sobre
`shared/dialogs/Modal` y `shared/table/DataTable`, configurables vía props. Esto es lo que permite
que "Confirmar y cobrar" en Ventas reutilice exactamente el mismo panel de pagos que ya usa el POS.

---

## Supuestos y limitaciones actuales

1. **Sin suite de pruebas automatizadas propia.** La verificación es type-check + lint + build; no
   hay tests de componentes ni end-to-end en este repositorio.
2. **El carrito no se sincroniza entre dispositivos.** Al vivir solo en `localStorage`, un cliente
   que inicia sesión desde otro navegador no ve el carrito armado en el primero.
3. **No hay pasarela de pago en línea real en el checkout** — el pago de un pedido lo completa un
   empleado desde el panel ("Confirmar y cobrar"), no una tarjeta al momento de comprar.
4. **Sin recuperación de contraseña ni verificación de correo**, ni para empleados ni para clientes
   — las páginas correspondientes no están conectadas a ningún endpoint real.
5. **El widget de chat depende de que el microservicio del chatbot esté corriendo por separado** — si
   no está disponible, el widget no tiene un estado de error dedicado más allá del genérico.

---

## Posibles mejoras futuras

- **Suite de pruebas** (Vitest + Testing Library para componentes, Playwright para end-to-end del
  flujo completo de compra).
- **Sincronización del carrito en el backend** para que un cliente autenticado lo vea igual en
  cualquier dispositivo.
- **Recuperación de contraseña real** para empleados y clientes, una vez exista el servicio de email
  correspondiente conectado a esos flujos.
- **Internacionalización (i18n)** — hoy todos los textos están en español embebidos en el código.
- **PWA / soporte offline** para el catálogo de la tienda en línea.

---

## Créditos

**Proyecto académico desarrollado para el curso de Software IA — Campus.**

- Desarrollado por: **Kevin Sierra**
- Repositorio backend: [Kevinsierra1/Backend_Proyecto_IA](https://github.com/Kevinsierra1/Backend_Proyecto_IA)
- Repositorio chatbot: [PaulaV09/ChatBotSmartLiquor](https://github.com/PaulaV09/ChatBotSmartLiquor)
