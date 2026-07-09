# FADS-001

# Frontend Architecture & Design Specification

# Design System

Versión 1.0

Estado: Approved

------

# 1. Introducción

## 1.1 Objetivo

Este documento define el sistema de diseño oficial de SmartLiquor ERP.

El propósito es garantizar que todas las pantallas del sistema mantengan una identidad visual consistente, profesional y moderna, independientemente del desarrollador que implemente la interfaz.

El Design System será la única fuente de verdad para:

- identidad visual;
- componentes;
- estilos;
- espaciado;
- iconografía;
- tipografía;
- animaciones;
- interacción;
- accesibilidad.

Ningún componente podrá implementarse fuera de las reglas definidas en este documento.

------

# 2. Filosofía de Diseño

SmartLiquor ERP no debe verse como un panel administrativo genérico.

Debe transmitir inmediatamente las siguientes características:

- Profesionalismo
- Elegancia
- Rapidez
- Orden
- Claridad
- Confianza

La aplicación será utilizada diariamente por:

- Administradores
- Cajeros
- Bodegueros
- Supervisores
- Gerentes

Por esta razón el diseño debe priorizar:

- velocidad de uso;
- lectura rápida;
- mínima carga cognitiva;
- consistencia visual.

Cada elemento de la interfaz debe tener un propósito.

No existirán elementos decorativos innecesarios.

------

# 3. Principios Visuales

Toda decisión de diseño deberá cumplir los siguientes principios.

## Simplicidad

Eliminar todo elemento innecesario.

La interfaz debe respirar.

------

## Consistencia

Botones iguales.

Inputs iguales.

Cards iguales.

Espaciados iguales.

Tipografía igual.

------

## Jerarquía

El usuario debe identificar inmediatamente:

- qué es importante;
- qué es secundario;
- qué puede hacer.

------

## Espacio en blanco

El espacio vacío es parte del diseño.

Nunca saturar pantallas.

------

## Rapidez

Las acciones frecuentes deben requerir la menor cantidad posible de clics.

------

## Accesibilidad

Todo componente deberá cumplir WCAG AA.

------

# 4. Inspiración Visual

El estilo estará inspirado en productos reconocidos por su calidad de diseño:

- Linear
- Stripe Dashboard
- Notion
- Vercel
- Apple
- Arc Browser

No se copiará ningún diseño.

Solo se tomará inspiración en:

- limpieza;
- uso del espacio;
- tipografía;
- organización;
- experiencia de usuario.

------

# 5. Identidad de Marca

SmartLiquor representa una empresa dedicada a la comercialización de bebidas premium.

La identidad visual debe transmitir:

- sofisticación;
- calidad;
- estabilidad;
- tecnología.

No debe parecer una licorera tradicional.

Debe sentirse como un software empresarial moderno.

------

# 6. Personalidad Visual

La interfaz tendrá la siguiente personalidad.

Elegante.

Sobria.

Premium.

Tecnológica.

Minimalista.

Confiable.

------

# 7. Lenguaje Visual

Evitar:

❌ colores muy fuertes

❌ degradados exagerados

❌ sombras pesadas

❌ iconos grandes

❌ bordes gruesos

❌ animaciones excesivas

Utilizar:

✔ mucho espacio

✔ colores neutros

✔ tipografía limpia

✔ microanimaciones

✔ componentes consistentes

------

# 8. Paleta Principal

## Primary

Negro grafito

```
#171717
```

Será utilizado para:

- botones principales;
- sidebar;
- encabezados;
- navegación.

------

## Secondary

Gris oscuro

```
#3F3F46
```

------

## Accent

Dorado Premium

```
#C9A227
```

Este color representa:

- whisky;
- barricas;
- bebidas premium.

Nunca se utilizará como color dominante.

Solo:

- indicadores;
- badges;
- detalles;
- foco visual.

------

## Success

```
#16A34A
```

------

## Warning

```
#F59E0B
```

------

## Danger

```
#DC2626
```

------

## Info

```
#2563EB
```

------

# 9. Escala de Grises

```
Gray 50

Gray 100

Gray 200

Gray 300

Gray 400

Gray 500

Gray 600

Gray 700

Gray 800

Gray 900
```

Toda la interfaz utilizará esta escala.

Nunca colores aleatorios.

------

# 10. Fondos

Background principal

```
#F7F8FA
```

------

Cards

```
#FFFFFF
```

------

Sidebar

```
#18181B
```

------

Topbar

Blanco.

------

# 11. Bordes

Todos los componentes compartirán el mismo color.

```
#E4E4E7
```

Nunca bordes negros.

------

# 12. Tipografía

Fuente oficial

**Inter**

Fallback:

System UI

Arial

Sans-serif

------

# 13. Escala Tipográfica

Display

48px

------

H1

36px

------

H2

30px

------

H3

24px

------

H4

20px

------

Body Large

18px

------

Body

16px

------

Small

14px

------

Caption

12px

------

# 14. Peso Tipográfico

Regular

400

Medium

500

SemiBold

600

Bold

700

Nunca utilizar pesos superiores.

------

# 15. Espaciado

Toda la aplicación utilizará una escala de 4 px.

```
4

8

12

16

20

24

32

40

48

64

80
```

No se utilizarán valores arbitrarios.

------

# 16. Border Radius

Botones

10px

Inputs

12px

Cards

16px

Dialogs

18px

Badges

999px

------

# 17. Elevaciones

Nivel 1

Cards normales

------

Nivel 2

Dropdowns

------

Nivel 3

Dialogs

------

Nivel 4

Modales críticos

Nunca sombras exageradas.

------

# 18. Iconografía

Única librería permitida

**Lucide React**

No mezclar iconografías.

Todos los iconos serán:

20px

o

18px

------

# 19. Estados

Todos los componentes tendrán:

Default

Hover

Focused

Pressed

Loading

Disabled

Error

Success

Selected

Sin excepciones.

------

# 20. Animaciones

Las animaciones deben ser casi imperceptibles.

Duración estándar

150 ms

Duración media

200 ms

Duración larga

300 ms

------

Transiciones permitidas

Fade

Scale

Slide

Opacity

Nunca rebotes.

Nunca animaciones teatrales.

------

# 21. Responsive

Desktop

≥1440 px

------

Laptop

≥1280 px

------

Tablet

≥768 px

------

Mobile

≥375 px

------

El diseño será **Desktop First**.

------

# 22. Accesibilidad

Todo componente deberá cumplir:

- navegación por teclado;
- foco visible;
- contraste mínimo WCAG AA;
- etiquetas accesibles;
- compatibilidad con lectores de pantalla.

------

# 23. Filosofía de Componentes

Todo componente debe cumplir:

- reutilizable;
- desacoplado;
- configurable;
- tipado;
- accesible;
- documentado.

No existirán componentes duplicados.

------

# 24. Naming Convention

Ejemplos

PrimaryButton

SecondaryButton

ProductCard

DashboardCard

SalesTable

CustomerModal

InventoryChart

Nunca nombres genéricos como:

Button2

CardNew

TableFinal

------

# 25. Resultado Esperado

Al finalizar la implementación del Design System, cualquier pantalla del ERP deberá ser reconocible inmediatamente como parte del ecosistema SmartLiquor, manteniendo una apariencia uniforme, moderna y profesional.

La experiencia visual deberá transmitir la sensación de estar utilizando un software empresarial de alta calidad, preparado para entornos corporativos y operaciones críticas.