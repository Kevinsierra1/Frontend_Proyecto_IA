# FADS-004

# Layout & Navigation Specification

**Versión:** 1.0
 **Estado:** Approved

------

# 1. Objetivo

Este documento define la arquitectura visual del ERP, los layouts oficiales, la navegación, la organización de módulos y la experiencia general del usuario.

Todos los módulos deberán utilizar estos layouts sin excepción.

El objetivo es que el usuario nunca tenga que "aprender de nuevo" cómo funciona una pantalla.

------

# 2. Filosofía de Navegación

La navegación debe cumplir cinco principios:

- Consistente.
- Rápida.
- Predictible.
- Jerárquica.
- Escalable.

Un usuario debe poder acceder a cualquier módulo importante en un máximo de tres clics.

------

# 3. Layouts Oficiales

El sistema tendrá cuatro layouts oficiales.

```
AuthLayout

DashboardLayout

BlankLayout

ErrorLayout
```

No se crearán layouts adicionales sin una justificación técnica.

------

# 4. AuthLayout

Utilizado exclusivamente para autenticación.

Pantallas:

- Login.
- Recuperar contraseña.
- Restablecer contraseña.
- Verificación de código (si se implementa MFA).

------

## Diseño

Pantalla dividida en dos columnas.

```
+--------------------------------------------------------------+
|                      |                                       |
|                      |                                       |
|    Imagen Premium    |         Formulario Login              |
|                      |                                       |
|                      |                                       |
+--------------------------------------------------------------+
```

### Lado izquierdo

Imagen a pantalla completa.

No será una fotografía cualquiera.

La imagen debe transmitir:

- elegancia;
- calidad;
- tradición;
- bebidas premium.

Ejemplos:

- cava moderna;
- barricas;
- whisky premium;
- vino de alta gama;
- botellas premium.

Con un filtro oscuro para mantener la armonía visual.

------

### Lado derecho

Contendrá únicamente:

- Logo.
- Nombre SmartLiquor ERP.
- Mensaje de bienvenida.
- Campo correo.
- Campo contraseña.
- Recordarme.
- Botón ingresar.
- Enlace recuperar contraseña.
- Información de versión.

No habrá elementos innecesarios.

------

# 5. DashboardLayout

Es el layout principal del ERP.

```
+--------------------------------------------------------------+
|                          TOPBAR                              |
+-------------+------------------------------------------------+
|             |                                                |
|             |                                                |
| SIDEBAR     |                 CONTENIDO                      |
|             |                                                |
|             |                                                |
+-------------+------------------------------------------------+
```

------

# 6. Sidebar

Será fijo.

Ancho expandido:

280 px.

Ancho colapsado:

80 px.

No desaparecerá en escritorio.

------

## Contenido

Parte superior

```
Logo

SmartLiquor ERP
```

------

Centro

Menú principal.

------

Parte inferior

Usuario conectado.

Configuración.

Cerrar sesión.

Versión.

------

# 7. Organización del Menú

No quiero un menú interminable.

Quiero una jerarquía lógica.

```
Dashboard

──────────────────────

Catálogo

 Productos

 Categorías

 Marcas

 Presentaciones

 Unidades

 Impuestos

──────────────────────

Inventario

 Existencias

 Lotes

 Ajustes

 Movimientos

 Kardex

 Ubicaciones

──────────────────────

Compras

 Órdenes

 Recepciones

 Devoluciones

──────────────────────

Ventas

 POS

 Ventas

 Cotizaciones

──────────────────────

Clientes

──────────────────────

Proveedores

──────────────────────

Facturación

 Facturas

 Notas Crédito

 Notas Débito

──────────────────────

Pagos

 Métodos

 Recaudos

──────────────────────

Reportes

──────────────────────

Administración

 Usuarios

 Roles

 Permisos

 Auditoría

 Configuración
```

La organización responde al flujo natural del negocio.

------

# 8. Sidebar Inteligente

El menú tendrá:

- búsqueda;
- favoritos;
- módulos recientes.

Ejemplo.

```
Buscar módulo...
```

El usuario podrá escribir:

```
Producto
```

y navegar inmediatamente.

------

# 9. Favoritos

Cada usuario podrá marcar módulos como favoritos.

Ejemplo.

```
⭐ Productos

⭐ POS

⭐ Ventas
```

Estos aparecerán al inicio del menú.

------

# 10. Módulos Recientes

El sistema recordará los últimos módulos utilizados.

Ejemplo.

```
Ventas

Clientes

Inventario
```

------

# 11. Topbar

No será únicamente una barra vacía.

Contendrá.

Izquierda.

Breadcrumb.

------

Centro.

Buscador global.

------

Derecha.

Acciones rápidas.

Notificaciones.

Empresa.

Sucursal.

Usuario.

Avatar.

------

# 12. Breadcrumb

Ejemplo.

```
Dashboard

>

Inventario

>

Movimientos
```

Será generado automáticamente.

------

# 13. Buscador Global

No buscará únicamente módulos.

También buscará:

- productos;
- clientes;
- proveedores;
- facturas;
- ventas.

Similar al Spotlight de macOS o la búsqueda global de Notion.

------

# 14. Acciones Rápidas

Botón flotante.

Ejemplo.

```
+

Nueva Venta

Nuevo Producto

Nuevo Cliente

Registrar Compra

Ajuste Inventario
```

No será necesario entrar al módulo correspondiente.

------

# 15. Centro de Notificaciones

Mostrará.

Stock crítico.

Productos próximos a vencer.

Nuevas ventas.

Compras pendientes.

Errores del sistema.

Actualizaciones.

------

# 16. Perfil de Usuario

Menú desplegable.

```
Mi Perfil

Cambiar contraseña

Preferencias

Tema

Cerrar sesión
```

------

# 17. Área de Contenido

Toda página seguirá exactamente la misma estructura.

```
Título

Descripción

Acciones

--------------------------------

Filtros

--------------------------------

Contenido

--------------------------------

Paginación
```

Nunca improvisar layouts.

------

# 18. Encabezado de Página

Ejemplo.

```
Productos

Administra el catálogo de productos del ERP.

[Nuevo Producto]

[Exportar]
```

Todas las páginas tendrán este formato.

------

# 19. Tarjetas KPI

El Dashboard utilizará siempre la misma estructura.

Ejemplo.

```
Ventas Hoy

Ingresos

Clientes Nuevos

Stock Bajo
```

No cambiará entre módulos.

------

# 20. Dashboard Principal

La pantalla inicial será ejecutiva.

Distribución sugerida.

```
KPIs

-----------------------------

Ventas últimos 30 días

-----------------------------

Ingresos

-----------------------------

Top Productos

-----------------------------

Top Categorías

-----------------------------

Alertas

-----------------------------

Actividad Reciente

-----------------------------

Productos próximos a vencer

-----------------------------

Stock Crítico
```

Todo será configurable.

------

# 21. Navegación entre Módulos

El cambio de módulo deberá sentirse inmediato.

Se utilizará:

- Lazy Loading.
- Transiciones suaves.
- Skeletons durante la carga.

Nunca pantallas en blanco.

------

# 22. Navegación por Teclado

Atajos sugeridos.

| Atajo    | Acción             |
| -------- | ------------------ |
| Ctrl + K | Paleta de comandos |
| Ctrl + / | Buscar             |
| Alt + D  | Dashboard          |
| Alt + P  | Productos          |
| Alt + V  | Ventas             |
| Alt + I  | Inventario         |

Los atajos mejorarán la productividad de usuarios frecuentes.

------

# 23. Layout Responsive

## Desktop

Sidebar fija.

------

## Laptop

Sidebar colapsable.

------

## Tablet

Sidebar tipo Drawer.

------

## Mobile

Menú tipo Overlay.

La prioridad del proyecto seguirá siendo el uso en escritorio.

------

# 24. Gestión de Múltiples Empresas

Aunque inicialmente el ERP será para una única licorera, el layout reservará espacio para seleccionar empresa o sucursal en el futuro.

Esto evita rediseños si el sistema evoluciona.

------

# 25. Estados de Navegación

El usuario siempre sabrá:

- dónde está;
- qué módulo está activo;
- qué acción está realizando;
- cómo regresar.

Nunca habrá navegación ambigua.

------

# 26. Páginas Especiales

El sistema tendrá layouts específicos para:

- 401 — No autorizado.
- 403 — Acceso denegado.
- 404 — Página no encontrada.
- 500 — Error interno.
- Mantenimiento.
- Sin conexión.

Todos mantendrán la identidad visual del ERP.

------

# 27. Experiencia General

El usuario debe sentir que trabaja con una aplicación de escritorio moderna, aunque esté usando un navegador.

La navegación será fluida, coherente y centrada en la productividad.

------

# 28. Conclusión

La estructura de navegación definida en este documento proporciona una experiencia uniforme y profesional, permitiendo que cualquier usuario pueda desplazarse por SmartLiquor ERP de forma intuitiva y eficiente.