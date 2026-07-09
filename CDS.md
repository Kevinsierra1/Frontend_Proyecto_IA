# CDS-001

# Component Design System

**Versión:** 1.0

**Estado:** Approved

------

# Objetivo

Definir absolutamente todos los componentes reutilizables del ERP.

Ningún desarrollador deberá crear un componente nuevo sin revisar primero este documento.

------

# Filosofía

Todo el ERP se construirá mediante composición.

Nunca mediante duplicación.

Ejemplo.

En lugar de tener:

```
ProductButton

SaveButton

DeleteButton

CancelButton

ConfirmButton
```

Existirá únicamente:

```
Button
```

configurable.

------

# Componentes Base

## Button

Será el componente más reutilizado.

Props.

```
variant

size

loading

disabled

leftIcon

rightIcon

fullWidth

rounded

onClick
```

Variants.

Primary

Secondary

Outline

Ghost

Danger

Success

Warning

Link

------

Estados.

Default

Hover

Focus

Disabled

Loading

------

Nunca crear botones personalizados.

------

# Input

Tipos.

Text

Password

Email

Number

Money

Phone

Barcode

Search

Textarea

Props.

Label

Placeholder

Error

HelperText

Icon

Disabled

Required

ReadOnly

------

Todos los Inputs deberán integrarse automáticamente con React Hook Form.

------

# Select

Debe soportar.

Single

Multiple

Search

Async

Grouped

Virtual Scroll

------

# Checkbox

Con Label.

HelperText.

Error.

------

# Switch

Para configuraciones.

------

# RadioGroup

Para opciones exclusivas.

------

# DatePicker

Compatible con.

Fecha.

Hora.

Fecha y Hora.

Rango.

------

# Badge

Variants.

Success

Danger

Info

Warning

Neutral

------

# Alert

Tipos.

Success

Warning

Error

Info

------

# Card

Será el componente base del Dashboard.

Todos los módulos reutilizarán el mismo Card.

------

# Modal

Props.

Title

Description

Footer

Size

CloseOnOverlay

CloseOnEscape

Loading

------

No crear modales diferentes.

------

# Drawer

Desktop.

Lateral.

Mobile.

Bottom Sheet.

------

# Tooltip

Siempre reutilizable.

------

# Popover

Para acciones rápidas.

------

# Dropdown

Context Menu.

User Menu.

Actions.

------

# Breadcrumb

Único componente.

------

# Tabs

Horizontal.

Vertical.

Scrollable.

------

# Accordion

Para configuraciones.

------

# Table

Este probablemente será el componente más complejo.

------

## DataTable

Características.

Paginación.

Búsqueda.

Ordenamiento.

Filtros.

Selección múltiple.

Exportar.

Columnas configurables.

Acciones.

Loading.

Empty State.

Responsive.

Virtualización preparada.

------

Nunca crear otra tabla.

------

# SearchBar

Reutilizable.

Productos.

Clientes.

Proveedores.

Usuarios.

------

# KPI Card

Dashboard.

Ventas.

Inventario.

Compras.

Administración.

Todos reutilizarán el mismo componente.

------

# ChartCard

Wrapper para gráficos.

------

# Timeline

Auditoría.

Historial.

Kardex.

Actividad.

------

# Avatar

Usuario.

Cliente.

Proveedor.

------

# Empty State

Con.

Ilustración.

Título.

Descripción.

Botón.

------

# Skeleton

Variantes.

Tabla.

Card.

Formulario.

Dashboard.

Lista.

------

# FileUploader

Drag & Drop.

Preview.

Progress.

Remove.

------

# ImageViewer

Zoom.

Fullscreen.

------

# Notification

Toast.

Success.

Warning.

Error.

Info.

------

# Confirm Dialog

Eliminar.

Cerrar Caja.

Anular Venta.

Eliminar Producto.

Todos reutilizarán exactamente el mismo diálogo.

------

# Loading Overlay

Para operaciones críticas.

------

# Layout

Componentes.

Sidebar.

Topbar.

PageHeader.

Content.

Footer.

------

# Sidebar

Soportará.

Collapsed.

Expanded.

Pinned.

Floating.

------

# Topbar

Componentes.

Buscador.

Notificaciones.

Usuario.

Tema.

Breadcrumb.

------

# PageHeader

Todos los módulos utilizarán el mismo.

```
Título

Descripción

Botones

Breadcrumb
```

------

# Estadísticas

Componentes.

Mini KPI.

Large KPI.

Metric Card.

Progress Card.

------

# POS

Componentes exclusivos.

CartItem.

PaymentPanel.

CustomerSelector.

BarcodeInput.

SaleSummary.

ProductGrid.

NumericKeyboard.

PaymentMethod.

ReceiptPreview.

------

# Inventario

Componentes.

StockIndicator.

LotBadge.

KardexTimeline.

MovementCard.

WarehouseSelector.

------

# Productos

Componentes.

ProductCard.

ProductGallery.

PriceCard.

InventoryCard.

ProductHistory.

------

# Compras

PurchaseTimeline.

SupplierCard.

OrderStatus.

ReceptionCard.

------

# Administración

PermissionMatrix.

RoleCard.

AuditTimeline.

UserCard.

------

# Convención

Cada componente tendrá.

```
Component.tsx

Component.types.ts

Component.test.tsx

index.ts
```

------

# Objetivo

Al finalizar el proyecto debería existir aproximadamente entre **70 y 100 componentes reutilizables**.

No 300.

La reutilización será uno de los indicadores principales de calidad del frontend.