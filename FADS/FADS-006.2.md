# FADS-006

# Screen Design Specification

## Parte II — POS, Ventas, Facturación, Pagos y Administración

**Versión:** 1.0
 **Estado:** Approved

------

# 24. Filosofía del POS

El Punto de Venta es el corazón operativo de SmartLiquor ERP.

El objetivo principal es que un cajero pueda registrar una venta completa en menos de un minuto.

Principios de diseño:

- mínimo número de clics;
- navegación por teclado;
- búsqueda instantánea;
- información clara;
- respuesta inmediata.

El usuario no debe cambiar constantemente entre ventanas o abrir múltiples modales para completar una venta.

------

# 25. Layout General del POS

El POS utilizará un layout diferente al resto del ERP.

```
┌────────────────────────────────────────────────────────────────────────────┐
│ Barra Superior                                                             │
├──────────────────────────────┬─────────────────────────────────────────────┤
│                              │                                             │
│ Productos                    │ Carrito de Venta                            │
│                              │                                             │
│ Buscador                     │ Cliente                                     │
│ Categorías                   │ Productos Seleccionados                     │
│ Grid de Productos            │ Totales                                     │
│                              │ Métodos de Pago                             │
│                              │ Confirmar Venta                             │
└──────────────────────────────┴─────────────────────────────────────────────┘
```

La interfaz estará dividida en dos columnas permanentes.

------

# 26. Barra Superior del POS

Elementos:

- Caja activa.
- Cajero autenticado.
- Sucursal.
- Fecha y hora.
- Estado de conexión.
- Botón de suspensión de venta.
- Acceso rápido al Dashboard.

------

# 27. Panel Izquierdo – Catálogo

Este panel permitirá localizar productos de forma inmediata.

Contendrá:

- buscador global;
- filtros rápidos;
- categorías;
- marcas;
- promociones;
- favoritos.

Los productos se mostrarán como tarjetas visuales con:

- imagen;
- nombre;
- precio;
- stock disponible;
- indicador de promociones.

La búsqueda deberá responder mientras el usuario escribe.

------

# 28. Panel Derecho – Carrito

El carrito ocupará aproximadamente un 35 % del ancho de la pantalla.

Cada línea del carrito mostrará:

- imagen;
- nombre;
- presentación;
- cantidad;
- precio unitario;
- subtotal;
- acciones rápidas.

Acciones permitidas:

- aumentar cantidad;
- disminuir cantidad;
- editar precio (según permisos);
- aplicar descuento;
- eliminar.

------

# 29. Resumen de la Venta

Debajo del carrito se mostrará un resumen fijo.

Campos:

- Subtotal.
- Descuentos.
- IVA.
- Impuestos al consumo (si aplica).
- Total.
- Cantidad de artículos.

El total será el elemento visual más destacado de la pantalla.

------

# 30. Cliente

El cliente será opcional.

Opciones:

- Consumidor final.
- Buscar cliente existente.
- Crear cliente rápido.
- Editar cliente seleccionado.

No será necesario abandonar el POS para registrar un nuevo cliente.

------

# 31. Métodos de Pago

El sistema permitirá combinar varios métodos en una misma venta.

Ejemplo:

- efectivo;
- tarjeta débito;
- tarjeta crédito;
- transferencia;
- billetera digital;
- bono.

El POS calculará automáticamente el saldo restante.

------

# 32. Confirmación de Venta

Al confirmar:

1. validar stock;
2. validar precios;
3. registrar venta;
4. descontar inventario;
5. generar factura;
6. imprimir o enviar comprobante.

Todo deberá ejecutarse dentro de una única transacción.

------

# 33. Atajos de Teclado del POS

| Atajo        | Acción                 |
| ------------ | ---------------------- |
| F2           | Buscar producto        |
| F3           | Buscar cliente         |
| F4           | Aplicar descuento      |
| F5           | Cambiar método de pago |
| F8           | Suspender venta        |
| F9           | Confirmar venta        |
| ESC          | Cancelar acción        |
| Ctrl + Enter | Finalizar venta        |

El uso intensivo del teclado aumentará la productividad del cajero.

------

# 34. Suspensión de Ventas

El POS permitirá suspender una venta para retomarla posteriormente.

Cada venta suspendida almacenará:

- productos;
- cantidades;
- cliente;
- observaciones;
- usuario;
- fecha.

------

# 35. Ventas

El módulo de ventas mostrará el historial de transacciones.

Filtros principales:

- fecha;
- cliente;
- cajero;
- sucursal;
- estado;
- origen.

Tabla principal:

- número;
- fecha;
- cliente;
- total;
- estado;
- método de pago;
- usuario.

Acciones:

- ver detalle;
- imprimir;
- reenviar comprobante;
- anular (según permisos).

------

# 36. Detalle de Venta

La vista de detalle mostrará:

- información general;
- cliente;
- productos;
- descuentos;
- impuestos;
- pagos;
- factura asociada;
- auditoría de cambios.

------

# 37. Facturación

Listado con:

- número;
- cliente;
- fecha;
- total;
- estado;
- tipo de documento.

Acciones:

- visualizar;
- descargar PDF;
- reenviar por correo;
- generar nota crédito;
- generar nota débito.

------

# 38. Vista de Factura

El visor mostrará:

- encabezado empresarial;
- datos del cliente;
- detalle de productos;
- impuestos;
- totales;
- código QR (si aplica);
- historial de envíos.

La impresión deberá ser limpia y optimizada para papel térmico y tamaño carta.

------

# 39. Pagos

Este módulo administrará los recaudos y movimientos financieros.

Funciones:

- registrar pagos;
- consultar historial;
- reversar pagos autorizados;
- visualizar métodos de pago.

Tabla:

- referencia;
- fecha;
- tipo;
- monto;
- estado;
- usuario.

------

# 40. Reportes

El módulo de reportes se organizará por categorías.

## Ventas

- ventas diarias;
- ventas mensuales;
- ventas por cajero;
- ventas por categoría;
- ventas por producto.

## Inventario

- valorización;
- rotación;
- productos sin movimiento;
- stock crítico.

## Compras

- compras por proveedor;
- compras por período;
- costos.

## Clientes

- mejores clientes;
- frecuencia de compra;
- ticket promedio.

Todos los reportes deberán permitir exportación.

------

# 41. Usuarios

Tabla:

- nombre;
- correo;
- rol;
- estado;
- último acceso.

Acciones:

- crear;
- editar;
- bloquear;
- restablecer contraseña;
- asignar sucursal.

------

# 42. Roles

Cada rol definirá:

- permisos;
- alcance;
- módulos disponibles.

La edición se realizará mediante una interfaz visual basada en árboles o grupos de permisos.

------

# 43. Permisos

Los permisos se agruparán por módulo y acción.

Ejemplo:

Productos:

- ver;
- crear;
- editar;
- eliminar;
- exportar.

Ventas:

- consultar;
- anular;
- imprimir.

El usuario visualizará únicamente las opciones autorizadas.

------

# 44. Auditoría

Pantalla especializada para supervisión.

Columnas:

- fecha;
- usuario;
- módulo;
- acción;
- entidad;
- dirección IP;
- resultado.

Permitirá búsquedas avanzadas y filtros por rango de fechas.

------

# 45. Configuración

La configuración estará organizada en secciones:

- empresa;
- sucursales;
- cajas;
- impuestos;
- numeraciones;
- parámetros generales;
- copias de seguridad;
- integraciones futuras.

No será una única pantalla extensa, sino un conjunto de pestañas bien organizadas.

------

# 46. Conclusión

Las pantallas descritas en esta segunda parte cubren el núcleo operativo y administrativo de SmartLiquor ERP. El POS se concibe como una interfaz especializada de alta productividad, mientras que los módulos de ventas, facturación, pagos y administración mantienen una estructura uniforme con el resto del sistema, garantizando consistencia y facilidad de uso.