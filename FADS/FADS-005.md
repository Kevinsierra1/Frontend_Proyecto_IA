# FADS-005

# User Experience (UX) Specification

**Versión:** 1.0
 **Estado:** Approved

------

# 1. Objetivo

Este documento define la experiencia de usuario oficial del ERP SmartLiquor.

El objetivo es construir una interfaz que permita operar el negocio con la menor cantidad posible de clics, evitando procesos innecesarios y reduciendo la posibilidad de errores.

La experiencia debe priorizar:

- velocidad;
- claridad;
- productividad;
- consistencia.

------

# 2. Filosofía UX

Cada interacción del usuario debe responder a una de estas tres preguntas:

- ¿Qué estoy viendo?
- ¿Qué puedo hacer?
- ¿Qué acaba de ocurrir?

La interfaz nunca debe dejar dudas sobre el estado del sistema.

------

# 3. Flujo CRUD Estándar

Todos los módulos administrativos compartirán el mismo patrón de interacción:

```
Listado
    ↓
Filtros
    ↓
Seleccionar registro
    ↓
Ver detalle
    ↓
Editar
    ↓
Guardar
    ↓
Confirmación
```

Este flujo será idéntico para productos, clientes, proveedores, categorías, marcas y demás entidades.

------

# 4. Estructura Estándar de un Módulo

Cada módulo tendrá la siguiente composición:

```
Título
Descripción
Acciones principales

────────────────────────

Filtros

────────────────────────

Tabla

────────────────────────

Paginación
```

No se alterará esta estructura entre módulos.

------

# 5. Acciones Primarias

Las acciones más importantes siempre estarán visibles.

Ejemplo en Productos:

- Nuevo producto.
- Importar.
- Exportar.

No se ocultarán dentro de menús si son acciones frecuentes.

------

# 6. Acciones Secundarias

Las acciones menos utilizadas se agruparán en un menú contextual.

Ejemplo:

- Duplicar.
- Imprimir.
- Historial.
- Auditoría.

Esto mantiene la interfaz limpia.

------

# 7. Estrategia de Formularios

Todos los formularios seguirán el mismo diseño.

Se organizarán por secciones lógicas.

Ejemplo para un producto:

### Información General

- Nombre
- SKU
- Código de barras
- Estado

### Clasificación

- Categoría
- Marca
- Presentación
- Unidad de medida

### Comercial

- Precio de compra
- Precio de venta
- IVA

### Inventario

- Stock mínimo
- Stock máximo
- Permite lotes
- Fecha de vencimiento

No se utilizarán formularios largos sin organización.

------

# 8. Validaciones

Las validaciones serán inmediatas.

Nunca se esperará al envío del formulario para mostrar errores simples.

Ejemplos:

- campo obligatorio;
- formato de correo;
- longitud máxima;
- valor negativo.

Los mensajes deberán ser claros y orientados al usuario.

------

# 9. Confirmaciones

Solo se solicitará confirmación para acciones que no puedan revertirse fácilmente.

Ejemplos:

- eliminar;
- anular venta;
- cerrar caja;
- eliminar usuario.

Guardar un registro no requerirá confirmación adicional.

------

# 10. Eliminación de Registros

La eliminación física será excepcional.

En la mayoría de los casos se utilizará:

- desactivación;
- anulación;
- cambio de estado.

Esto favorece la trazabilidad.

------

# 11. Búsqueda

Cada módulo tendrá un buscador principal.

Características:

- búsqueda por texto;
- debounce;
- respuesta inmediata;
- búsqueda sobre varios campos.

Ejemplo en Productos:

El usuario podrá escribir:

```
Jack
```

Y encontrar:

- Jack Daniel's 750 ml
- Jack Daniel's Honey
- Jack Daniel's Apple

Sin necesidad de conocer el SKU.

------

# 12. Filtros Inteligentes

Los filtros serán persistentes durante la sesión.

Ejemplo:

Estado: Activo

Categoría: Whisky

Marca: Johnnie Walker

Al volver al módulo, los filtros permanecerán.

------

# 13. Ordenamiento

Todas las tablas permitirán ordenar por:

- nombre;
- fecha;
- precio;
- existencia;
- estado.

El criterio seleccionado se recordará durante la sesión.

------

# 14. Selección Múltiple

Las tablas permitirán seleccionar múltiples registros para realizar acciones masivas.

Ejemplos:

- activar;
- desactivar;
- exportar;
- imprimir etiquetas.

------

# 15. Exportación

Todos los listados importantes podrán exportarse.

Formatos iniciales:

- Excel.
- PDF.

Las exportaciones respetarán los filtros activos.

------

# 16. Importación

Los módulos que lo requieran permitirán carga masiva mediante plantillas.

Ejemplos:

- productos;
- clientes;
- proveedores.

El sistema mostrará un resumen de errores antes de confirmar la importación.

------

# 17. Estados Vacíos

Cuando un módulo no tenga información se mostrará un estado amigable.

Ejemplo:

> Aún no existen productos registrados.

Acción sugerida:

**Crear primer producto**

Nunca se mostrarán tablas vacías sin contexto.

------

# 18. Mensajes del Sistema

Los mensajes deberán ser claros y orientados a la acción.

Incorrecto:

> Error 500.

Correcto:

> No fue posible guardar el producto. Intenta nuevamente o contacta al administrador si el problema persiste.

------

# 19. Notificaciones

Las notificaciones serán breves.

Ejemplos:

- Producto creado correctamente.
- Venta registrada.
- Inventario actualizado.
- Cliente eliminado.

No se utilizarán mensajes largos para operaciones exitosas.

------

# 20. Dashboard

El Dashboard no será un simple resumen.

Debe responder rápidamente a preguntas como:

- ¿Cómo van las ventas hoy?
- ¿Qué productos tienen bajo stock?
- ¿Qué categorías generan más ingresos?
- ¿Qué facturas están pendientes?
- ¿Qué productos están próximos a vencer?

Toda la información deberá ser accionable.

------

# 21. Experiencia del POS

El módulo POS será el centro operativo del ERP.

Principios:

- máximo rendimiento;
- mínimo número de clics;
- navegación por teclado;
- búsqueda instantánea;
- lectura clara del carrito.

El cajero debe poder completar una venta sin utilizar el mouse si lo desea.

------

# 22. Flujo del POS

```
Buscar producto
    ↓
Agregar al carrito
    ↓
Modificar cantidades
    ↓
Aplicar descuentos autorizados
    ↓
Seleccionar cliente (opcional)
    ↓
Seleccionar método de pago
    ↓
Confirmar venta
    ↓
Generar factura
```

El flujo no deberá interrumpirse con ventanas innecesarias.

------

# 23. Accesos Rápidos

Los usuarios frecuentes contarán con accesos directos a las operaciones más utilizadas.

Ejemplos:

- Nueva venta.
- Nuevo producto.
- Registrar compra.
- Crear cliente.

Disponibles desde el Dashboard y la paleta de comandos.

------

# 24. Historial Reciente

El sistema mostrará accesos rápidos a:

- últimas ventas consultadas;
- últimos clientes;
- productos recientemente editados.

Esto reduce el tiempo de navegación.

------

# 25. Gestión de Errores

Cuando ocurra un error:

1. Explicar el problema en lenguaje claro.
2. Indicar una posible solución.
3. Permitir reintentar la operación cuando sea posible.

Nunca se expondrán detalles técnicos del backend.

------

# 26. Accesibilidad

Toda interacción deberá ser posible mediante:

- teclado;
- lector de pantalla;
- foco visible;
- contraste adecuado.

------

# 27. Rendimiento Percibido

El usuario nunca deberá sentir que el sistema está bloqueado.

Se utilizarán:

- Skeleton Loaders.
- Optimistic UI cuando sea apropiado.
- Indicadores de progreso en operaciones largas.

------

# 28. Consistencia

Una acción deberá comportarse igual en todos los módulos.

Ejemplo:

Si el botón "Guardar" es verde y está ubicado en la parte superior derecha en Productos, deberá mantener ese comportamiento en Clientes, Proveedores e Inventario.

------

# 29. Productividad

El sistema estará diseñado para usuarios que trabajan durante toda la jornada.

Se minimizarán:

- desplazamientos innecesarios;
- clics repetitivos;
- cambios constantes de contexto.

------

# 30. Conclusión

La experiencia de usuario de SmartLiquor ERP deberá transmitir rapidez, claridad y confianza, permitiendo que cualquier operación cotidiana pueda realizarse con eficiencia y sin ambigüedades. La consistencia entre módulos reducirá la curva de aprendizaje y favorecerá una operación más productiva.