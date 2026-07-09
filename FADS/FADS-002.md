# FADS-002

# Frontend Architecture Specification

**Versión:** 1.0
 **Estado:** Approved

------

# 1. Objetivo

Este documento define la arquitectura técnica oficial del frontend de SmartLiquor ERP.

El objetivo es construir una aplicación:

- Escalable
- Modular
- Tipada
- Fácil de mantener
- Fácil de probar
- Preparada para crecer durante años

La arquitectura deberá soportar más de 30 módulos sin degradar su organización.

------

# 2. Stack Tecnológico

El frontend será construido exclusivamente con las siguientes tecnologías.

| Tecnología      | Versión        |
| --------------- | -------------- |
| React           | 19             |
| TypeScript      | 5.x            |
| Vite            | Última estable |
| React Router    | 7              |
| Tailwind CSS    | 4              |
| shadcn/ui       | Última estable |
| Radix UI        | Última estable |
| TanStack Query  | 5              |
| Zustand         | 5              |
| React Hook Form | 7              |
| Zod             | 4              |
| Axios           | Última estable |
| Framer Motion   | Última estable |
| Recharts        | Última estable |
| Lucide React    | Última estable |
| ESLint          | Última estable |
| Prettier        | Última estable |

No se utilizarán librerías adicionales sin aprobación.

------

# 3. Principios Arquitectónicos

## P-001 — Modularidad

Cada módulo será independiente.

Ejemplo:

```
Products

Customers

Inventory

Sales

Invoices

Reports
```

Cada módulo tendrá sus propios:

- componentes
- páginas
- hooks
- servicios
- tipos
- validaciones

------

## P-002 — Separación de Responsabilidades

Nunca mezclar:

UI

↓

Estado

↓

Servicios

↓

API

↓

Tipos

Cada capa tendrá una única responsabilidad.

------

## P-003 — Reutilización

Todo componente reutilizable será compartido.

Nunca duplicar código.

------

## P-004 — Tipado Estricto

Todo el proyecto utilizará TypeScript en modo estricto.

No se permitirá:

```
any
```

Salvo casos excepcionales y documentados.

------

# 4. Arquitectura General

La arquitectura seguirá una organización **Feature-Based**.

No se organizará por tipo de archivo.

Ejemplo incorrecto:

```
components/

pages/

hooks/

services/
```

Esto se vuelve inmanejable en proyectos grandes.

------

La estructura será por módulos.

```
src/

modules/

shared/

layouts/

router/

services/

styles/

assets/

hooks/

types/

utils/
```

------

# 5. Estructura Completa

```
src

assets

components

hooks

layouts

modules

router

services

shared

styles

types

utils

App.tsx

main.tsx
```

------

# 6. Organización por Módulos

Ejemplo:

```
modules/

products/

inventory/

sales/

customers/

suppliers/

purchases/

payments/

invoices/

dashboard/

users/

roles/

permissions/

reports/

settings/

auth/
```

Cada módulo será completamente independiente.

------

# 7. Estructura Interna de un Módulo

Ejemplo:

```
products/

pages/

components/

hooks/

schemas/

services/

types/

constants/

routes.tsx

index.ts
```

Nunca habrá dependencias entre módulos.

------

# 8. Shared

Todo lo reutilizable vivirá aquí.

```
shared/

components

forms

table

charts

icons

dialogs

inputs

buttons

cards

layout

navigation
```

------

# 9. Layouts

Layouts globales.

```
layouts/

AuthLayout

DashboardLayout

BlankLayout

ErrorLayout
```

------

# 10. Router

Toda la navegación estará centralizada.

```
router/

index.tsx

protected.tsx

guest.tsx
```

------

# 11. Manejo del Estado

Se utilizarán dos estrategias.

## Estado Local

React State

Para:

- modales
- inputs
- tabs
- filtros locales

------

## Estado Global

Zustand

Solo para:

- usuario
- autenticación
- preferencias
- tema
- sidebar
- notificaciones

Nunca guardar datos del servidor.

------

# 12. Estado del Servidor

Toda la información obtenida desde la API será administrada exclusivamente mediante TanStack Query.

Nunca utilizar Zustand para almacenar:

- productos
- ventas
- clientes
- inventario

------

# 13. Comunicación con Backend

Toda comunicación será mediante Axios.

No se utilizará fetch directamente.

Existirá un único cliente HTTP.

```
services/

http.ts
```

------

# 14. Interceptores

Se implementarán interceptores para:

- JWT
- Refresh Token
- Manejo de errores
- CorrelationId
- Logging de desarrollo

------

# 15. Autenticación

El frontend utilizará JWT.

Flujo:

Login

↓

Guardar tokens

↓

Renovación automática

↓

Logout

------

El Refresh Token nunca será manipulado directamente por los módulos.

------

# 16. Guards

Existirán dos tipos.

GuestGuard

Para:

Login

Recuperar contraseña

------

AuthGuard

Para:

Todo el ERP.

------

# 17. Manejo de Errores

Se utilizarán:

Error Boundaries

- 

Pantallas amigables

Nunca mostrar errores internos del backend al usuario.

------

# 18. Validaciones

Todos los formularios utilizarán:

React Hook Form

- 

Zod

Nunca validaciones manuales.

------

# 19. Lazy Loading

Todas las páginas deberán cargarse bajo demanda.

Ejemplo:

Dashboard

↓

Se carga únicamente cuando el usuario entra.

------

# 20. Code Splitting

Cada módulo generará su propio bundle.

Esto mejora significativamente el rendimiento inicial.

------

# 21. Convenciones de Nombres

Componentes

PascalCase

```
ProductTable
```

Hooks

camelCase con prefijo use

```
useProducts
```

Archivos

kebab-case

```
product-table.tsx
```

Interfaces

Prefijo I

```
IProduct
```

Enums

Prefijo E

```
EProductStatus
```

Tipos

Prefijo T

```
TProductResponse
```

------

# 22. Importaciones

Se utilizarán aliases.

```
@

@/modules

@/shared

@/layouts

@/services

@/hooks

@/types
```

Nunca rutas relativas largas.

------

# 23. Internacionalización

Aunque inicialmente el idioma será español, la arquitectura deberá permitir incorporar internacionalización en el futuro sin modificar la estructura del proyecto.

Los textos visibles no deberán quedar embebidos en los componentes cuando exista posibilidad de reutilización.

------

# 24. Gestión de Permisos

El frontend no implementará reglas de negocio, pero sí controlará la visibilidad de elementos según los permisos recibidos desde el backend.

Ejemplos:

- ocultar botones de edición;
- deshabilitar acciones;
- ocultar módulos completos;
- restringir rutas.

La validación definitiva siempre será responsabilidad del backend.

------

# 25. Organización de Rutas

Cada módulo declarará sus propias rutas.

Ejemplo:

```
products/routes.tsx

sales/routes.tsx

inventory/routes.tsx
```

El router principal únicamente consolidará las rutas.

------

# 26. Estrategia de Formularios

Todos los formularios compartirán una estructura uniforme.

Cada formulario estará compuesto por:

- esquema Zod;
- formulario React Hook Form;
- componentes reutilizables;
- validaciones automáticas;
- mensajes consistentes;
- manejo uniforme de errores.

------

# 27. Estrategia de Tablas

Todas las tablas compartirán el mismo componente base.

Características obligatorias:

- paginación;
- búsqueda;
- ordenamiento;
- filtros;
- columnas configurables;
- selección múltiple;
- exportación;
- acciones rápidas;
- skeleton durante la carga;
- estados vacíos.

------

# 28. Manejo de Carga

No se utilizarán spinners de pantalla completa salvo durante el inicio de sesión.

Se utilizarán Skeleton Loaders para:

- tablas;
- tarjetas;
- gráficos;
- formularios.

Esto mejora la percepción de rendimiento.

------

# 29. Rendimiento

Buenas prácticas obligatorias:

- memoización cuando sea necesaria;
- lazy loading;
- code splitting;
- virtualización en tablas grandes;
- imágenes optimizadas;
- eliminación de renders innecesarios.

------

# 30. Escalabilidad

La arquitectura permitirá incorporar nuevos módulos sin afectar los existentes.

Agregar un nuevo módulo deberá implicar únicamente:

1. crear el directorio del módulo;
2. registrar sus rutas;
3. consumir los servicios correspondientes.

No será necesario modificar la arquitectura base.

------

# 31. Conclusión

La arquitectura definida en este documento proporciona una base sólida para el desarrollo del frontend de SmartLiquor ERP.

La organización por funcionalidades, el uso de herramientas modernas y la estricta separación de responsabilidades permitirán mantener un código limpio, escalable y preparado para evolucionar conforme crezca el sistema.