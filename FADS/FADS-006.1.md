# FADS-006

# Screen Design Specification

## Parte I

**Versión:** 1.0

**Estado:** Approved

------

# 1. Filosofía

Todas las pantallas deberán compartir exactamente la misma estructura.

El usuario nunca deberá preguntarse:

> "¿Dónde está el botón Nuevo?"

o

> "¿Dónde están los filtros?"

Todo debe estar siempre en el mismo lugar.

------

# 2. Estructura Base

Todas las páginas utilizarán esta distribución.

```
──────────────────────────────────────────────────────────────

Breadcrumb

Título

Descripción

Acciones principales

──────────────────────────────────────────────────────────────

Filtros

──────────────────────────────────────────────────────────────

Contenido

──────────────────────────────────────────────────────────────

Paginación

──────────────────────────────────────────────────────────────
```

------

# 3. Pantalla Login

Esta será la primera impresión del sistema.

Debe verse elegante.

No recargada.

No utilizar fondos planos.

------

## Layout

```
+--------------------------------------------------------------+

|                                                              |

|            Imagen Premium (45%)                              |

|--------------------------------------------------------------|

|                    Login (55%)                               |

+--------------------------------------------------------------+
```

------

## Imagen

No será una fotografía cualquiera.

Debe representar:

- cava premium
- whisky
- vino
- barricas
- licorera moderna

Con un overlay oscuro.

------

## Formulario

Elementos.

Logo.

SmartLiquor ERP

Bienvenido nuevamente.

Correo.

Contraseña.

Recordarme.

Botón.

Olvidé mi contraseña.

Versión del sistema.

Nada más.

------

# 4. Dashboard

Esta será la pantalla más importante.

Debe parecer un software empresarial.

------

## Layout

```
KPIs

--------------------------------------

Ventas

Ingresos

Clientes

Productos

--------------------------------------

Ventas últimos 30 días

(gráfico)

--------------------------------------

Ventas por Categoría

--------------------------------------

Top Productos

--------------------------------------

Productos Bajo Stock

--------------------------------------

Productos próximos a vencer

--------------------------------------

Últimas Ventas

--------------------------------------

Actividad Reciente
```

------

# 5. KPIs

Primera fila.

```
Ventas Hoy

Ingresos

Clientes Nuevos

Productos Activos
```

Segunda fila.

```
Stock Crítico

Productos por vencer

Compras Pendientes

Facturas Pendientes
```

Cada tarjeta incluirá:

- icono;
- indicador;
- porcentaje;
- comparación con el período anterior.

------

# 6. Dashboard Ejecutivo

El gerente debe responder en menos de un minuto:

¿Cómo va el negocio?

Por eso la pantalla mostrará:

Ventas.

Utilidad.

Rotación.

Stock.

Alertas.

Actividad.

Todo en una sola vista.

------

# 7. Productos

Es probablemente el módulo más usado.

------

## Layout

```
Productos

Administra el catálogo de productos.

[Nuevo Producto]

[Importar]

[Exportar]

---------------------------------------------------

Buscador

Categoría

Marca

Estado

Stock

---------------------------------------------------

Tabla

---------------------------------------------------

Paginación
```

------

# 8. Tabla Productos

Columnas.

Imagen.

SKU.

Código barras.

Nombre.

Categoría.

Marca.

Presentación.

Precio Compra.

Precio Venta.

Existencias.

Estado.

Acciones.

------

## Acciones

Ver.

Editar.

Duplicar.

Historial.

Desactivar.

------

# 9. Crear Producto

No será un formulario gigante.

Será dividido en Tabs.

------

## Información General

Nombre.

Descripción.

SKU.

Código Barras.

Estado.

------

## Clasificación

Categoría.

Marca.

Tipo Licor.

Presentación.

Unidad.

------

## Comercial

Precio Compra.

Margen.

Precio Venta.

IVA.

Descuento máximo.

------

## Inventario

Stock mínimo.

Stock máximo.

Maneja Lotes.

Fecha vencimiento.

Permite fraccionamiento.

------

## Multimedia

Imagen Principal.

Galería.

------

# 10. Categorías

Pantalla sencilla.

Tabla.

Nombre.

Descripción.

Estado.

Cantidad Productos.

------

# 11. Marcas

Similar.

Con:

Logo.

País.

Estado.

Productos asociados.

------

# 12. Presentaciones

Ejemplo.

```
Botella 375 ml

Botella 750 ml

Botella 1 L

Botella 1.75 L

Lata

Six Pack

Caja

Barril
```

------

# 13. Unidades

Ejemplo.

```
Unidad

Caja

Pack

Botella

Lata
```

------

# 14. Inventario

No quiero únicamente una tabla.

Quiero un Dashboard.

------

KPIs.

```
Productos

Stock Total

Valor Inventario

Stock Crítico
```

------

Gráficos.

Entradas.

Salidas.

Rotación.

------

Alertas.

Productos agotados.

Productos por vencer.

------

Tabla.

Existencias.

------

# 15. Kardex

Pantalla especializada.

Filtros.

Producto.

Fecha.

Tipo Movimiento.

Usuario.

------

Tabla.

Fecha.

Documento.

Movimiento.

Entrada.

Salida.

Saldo.

Costo.

Usuario.

------

# 16. Ajustes

Tabla.

Fecha.

Motivo.

Usuario.

Estado.

Detalle.

------

# 17. Lotes

Columnas.

Lote.

Producto.

Cantidad.

Fecha ingreso.

Fecha vencimiento.

Estado.

Ubicación.

------

Alerta visual.

Rojo.

Próximo a vencer.

------

# 18. Proveedores

KPIs.

Proveedores.

Compras.

Pendientes.

Monto.

------

Tabla.

Nombre.

NIT.

Ciudad.

Contacto.

Estado.

------

Detalle.

Información.

Compras.

Pagos.

Productos.

------

# 19. Clientes

Similar.

KPIs.

Clientes activos.

Nuevos.

Ventas.

Saldo.

------

Tabla.

Documento.

Nombre.

Correo.

Teléfono.

Ciudad.

Estado.

------

Detalle.

Compras.

Facturas.

Pagos.

Historial.

------

# 20. Compras

Tabla.

Número.

Proveedor.

Fecha.

Estado.

Total.

Acciones.

------

Formulario.

Proveedor.

Productos.

Cantidades.

Impuestos.

Observaciones.

------

# 21. Recepciones

Mostrar.

Compra.

Producto.

Cantidad recibida.

Pendiente.

Usuario.

Fecha.

------

# 22. Devoluciones

Tabla.

Proveedor.

Documento.

Motivo.

Estado.

------

# 23. Conclusión de la Parte I

Esta primera parte define el diseño funcional de los módulos base del ERP: autenticación, dashboard, catálogo, inventario, clientes, proveedores y compras.

Todos siguen una estructura uniforme, favoreciendo la consistencia visual y la productividad del usuario.