# FADS-003

# Component Library & UI Specification

**Versión:** 1.0
 **Estado:** Approved

------

# 1. Objetivo

Este documento define la librería oficial de componentes de SmartLiquor ERP.

Todos los módulos del sistema utilizarán exclusivamente los componentes aquí definidos para garantizar:

- Consistencia visual.
- Reutilización.
- Mantenimiento sencillo.
- Accesibilidad.
- Uniformidad en la experiencia de usuario.

Cada componente deberá cumplir los principios del Design System (FADS-001) y respetar la arquitectura establecida en el FADS-002.

------

# 2. Clasificación de Componentes

La librería estará organizada en cinco niveles:

```
Foundation
↓
Basic Components
↓
Composite Components
↓
Business Components
↓
Layouts
```

Esto permite reutilizar componentes pequeños para construir componentes más complejos.

------

# 3. Foundation

Son los elementos base sobre los que se construirá toda la interfaz.

## Tipografía

Componentes:

- Text
- Heading
- Label
- Caption

Responsabilidades:

- aplicar tamaños;
- aplicar pesos;
- aplicar colores;
- respetar accesibilidad.

Nunca se utilizarán etiquetas HTML con estilos manuales.

------

## Espaciado

Se utilizarán componentes auxiliares como:

- Stack
- Inline
- Spacer

Su función será mantener separaciones consistentes entre elementos sin recurrir a márgenes arbitrarios.

------

## Iconos

Única librería permitida:

**Lucide React**

Reglas:

- tamaño por defecto: 20 px;
- iconos decorativos con `aria-hidden`;
- iconos interactivos con etiqueta accesible.

------

# 4. Basic Components

## Button

Será el componente más utilizado del sistema.

Variantes:

- Primary
- Secondary
- Outline
- Ghost
- Danger
- Success
- Warning
- Link

Estados:

- default;
- hover;
- active;
- loading;
- disabled.

Características:

- icono opcional;
- icono a izquierda o derecha;
- spinner integrado;
- ancho automático o completo.

------

## IconButton

Botón únicamente con icono.

Uso:

- editar;
- eliminar;
- ver;
- descargar;
- imprimir;
- compartir.

Nunca deberá utilizarse sin tooltip cuando el significado no sea evidente.

------

## Input

Variantes:

- texto;
- contraseña;
- correo;
- número;
- búsqueda.

Características:

- label;
- placeholder;
- texto de ayuda;
- mensaje de error;
- contador de caracteres;
- iconos opcionales.

------

## TextArea

Características:

- autoajuste de altura;
- contador;
- validación integrada.

------

## Select

Permitirá:

- búsqueda;
- selección simple;
- carga asíncrona.

------

## MultiSelect

Permitirá:

- selección múltiple;
- búsqueda;
- chips;
- eliminación rápida.

------

## Checkbox

Variantes:

- individual;
- grupo.

------

## Radio Group

Selección exclusiva entre varias opciones.

------

## Switch

Uso:

- activar;
- desactivar;
- estados booleanos.

Nunca se utilizará para acciones destructivas.

------

## DatePicker

Permitirá:

- fecha;
- fecha y hora;
- rango.

------

## CurrencyInput

Especializado para valores monetarios.

Características:

- formato colombiano;
- separador de miles;
- validación.

------

## PercentageInput

Especializado para:

- IVA;
- descuentos;
- comisiones.

------

## SearchBox

Será el buscador estándar del ERP.

Con:

- debounce;
- icono;
- limpiar búsqueda.

------

# 5. Feedback Components

## Alert

Variantes:

- Success;
- Error;
- Warning;
- Info.

------

## Toast

Duración configurable.

Posición:

esquina superior derecha.

Nunca bloqueante.

------

## Progress

Uso:

- carga;
- importaciones;
- procesos largos.

------

## Skeleton

Todos los módulos deberán tener Skeletons específicos.

Ejemplos:

- tabla;
- formulario;
- dashboard;
- gráfica;
- tarjeta.

------

## Empty State

Pantalla reutilizable para:

- sin datos;
- búsqueda vacía;
- módulo sin registros.

Debe incluir:

- ilustración;
- mensaje;
- acción sugerida.

------

# 6. Navigation Components

## Sidebar

Características:

- colapsable;
- grupos;
- iconos;
- permisos;
- búsqueda de módulos.

------

## Topbar

Contendrá:

- búsqueda global;
- notificaciones;
- perfil;
- empresa activa;
- accesos rápidos.

------

## Breadcrumb

Generación automática según la ruta.

------

## Tabs

Para dividir formularios extensos.

------

## Pagination

Componente estándar con:

- tamaño de página;
- navegación;
- total de registros.

------

# 7. Data Display Components

## Badge

Variantes:

- success;
- warning;
- error;
- info;
- neutral;
- premium.

Uso:

- estados;
- categorías;
- indicadores.

------

## Card

Componente reutilizable para:

- dashboard;
- formularios;
- reportes;
- gráficos.

------

## KPI Card

Especializada para indicadores.

Contenido:

- título;
- valor;
- variación porcentual;
- icono;
- tendencia.

------

## Stat Card

Versión simplificada de KPI Card.

------

## Avatar

Mostrará:

- imagen;
- iniciales;
- estado de conexión.

------

## Divider

Separador visual.

Horizontal y vertical.

------

# 8. Business Components

Estos componentes representan directamente elementos del negocio.

------

## ProductCard

Mostrará:

- imagen;
- SKU;
- nombre;
- categoría;
- precio;
- stock;
- estado.

------

## InventoryCard

Mostrará:

- existencia;
- lote;
- vencimiento;
- ubicación.

------

## SaleSummaryCard

Resumen de una venta.

Incluye:

- cliente;
- total;
- método de pago;
- estado.

------

## CustomerCard

Información resumida del cliente.

------

## SupplierCard

Información resumida del proveedor.

------

## InvoiceCard

Factura resumida.

------

## ReportCard

Acceso rápido a reportes.

------

# 9. Tables

Existirá un único componente:

## DataTable

Capacidades:

- ordenamiento;
- búsqueda;
- filtros;
- paginación;
- exportación;
- selección múltiple;
- acciones;
- columnas configurables;
- virtualización para grandes volúmenes.

Todas las tablas del ERP derivarán de este componente.

------

# 10. Formularios

Los formularios reutilizarán:

- Form;
- FormField;
- FormLabel;
- FormMessage;
- FormControl.

Se integrarán con React Hook Form y Zod.

------

# 11. Dialogs

Tipos:

- Modal;
- Drawer;
- Confirm Dialog;
- Alert Dialog.

Acciones destructivas requerirán confirmación explícita.

------

# 12. Charts

La librería oficial será **Recharts**.

Componentes base:

- BarChart;
- LineChart;
- AreaChart;
- PieChart;
- DonutChart;
- RadarChart;
- HeatMap (cuando sea necesario).

Todos compartirán una misma configuración de colores, tipografía y leyendas.

------

# 13. Upload Components

Existirá un componente único para carga de archivos.

Características:

- arrastrar y soltar;
- selección manual;
- vista previa;
- progreso;
- validación de tamaño y formato.

------

# 14. Notification Center

Componente responsable de mostrar:

- notificaciones del sistema;
- alertas de inventario;
- mensajes administrativos.

Permitirá marcar notificaciones como leídas.

------

# 15. Command Palette

El ERP incorporará una paleta de comandos similar a Linear o VS Code.

Atajo sugerido:

```
Ctrl + K
```

Permitirá:

- navegar entre módulos;
- buscar clientes;
- buscar productos;
- abrir acciones frecuentes.

Esto mejorará significativamente la productividad.

------

# 16. Quick Actions

En el Dashboard existirá un componente reutilizable para acciones frecuentes:

- Nueva venta.
- Nuevo producto.
- Registrar compra.
- Crear cliente.
- Ajustar inventario.

------

# 17. Loading Components

Se definirán componentes específicos para:

- carga inicial;
- carga parcial;
- tablas;
- dashboards;
- gráficos;
- formularios.

No se utilizarán spinners genéricos cuando exista un Skeleton disponible.

------

# 18. Responsive Behaviour

Cada componente deberá especificar su comportamiento en:

- escritorio;
- portátil;
- tableta;
- móvil.

La adaptabilidad será parte del componente, no responsabilidad de cada pantalla.

------

# 19. Accesibilidad

Todos los componentes deberán cumplir:

- navegación por teclado;
- foco visible;
- roles ARIA adecuados;
- etiquetas descriptivas;
- contraste suficiente.

------

# 20. Convenciones

Todos los componentes:

- estarán completamente tipados;
- serán reutilizables;
- evitarán lógica de negocio;
- serán independientes del módulo que los utilice.

La lógica del negocio residirá únicamente en los módulos y servicios.

------

# 21. Conclusión

La Component Library constituye la base visual y funcional de SmartLiquor ERP. Su objetivo es garantizar una interfaz uniforme, profesional y mantenible, evitando duplicidad de componentes y asegurando que cualquier nueva funcionalidad conserve la identidad visual definida por el Design System.