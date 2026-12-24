# Fundamentos visuales

Cinco bases que sostienen la interfaz seria y minimalista. Si el proyecto ya
tiene tokens o design system, aplica estos principios con **sus** valores; no
impongas números nuevos. El detalle de tokens está en `tokens.md`.
Para convertir estos fundamentos en una identidad propia y evitar clichés, ver
[`direccion-de-arte.md`](direccion-de-arte.md). Las leyes de percepción y decisión
aplicadas a móvil están en [`leyes-ux.md`](leyes-ux.md).

| Fundamento | Qué controla | Dónde vive |
| --- | --- | --- |
| **Espaciado** (Whitespace) | Agrupación, respiro, ritmo | `tokens.md` escala de 4 pt |
| **Jerarquía** (Hierarchy) | Foco, peso, orden de lectura | `tokens.md` + componentes |
| **Grid** (12 columnas) | Alineación y proporción | este archivo + layout del proyecto |
| **Contraste** (Contrast) | Legibilidad y diferencia | `tokens.md`, `accesibilidad.md` |
| **Consistencia** (Consistency) | Mismos patrones en todo | tokens, haptics, motion, copy |

---

## 1. Espaciado (Whitespace)

El espacio en blanco es un elemento activo: separa grupos, marca proximidad y da
respiro. No es espacio sobrante que haya que llenar de tarjetas o adornos.

### Reglas

- Grid de **4 pt** para todo; los valores nacen de la escala (`4, 8, 12, 16, 20,
  24, 32, 48`), nunca de números arbitrarios.
- **Proximidad:** lo relacionado va junto (8–12); los grupos, separados (24–32);
  los márgenes de pantalla, 16–20; más aire **arriba** de un encabezado que debajo.
- Ritmo vertical consistente: misma separación entre secciones e ítems en todo el flujo.
- **Radios concéntricos:** si anidas una forma dentro de otra con inset, el radio
  exterior = radio interior + inset (ver `tokens.md`).
- Márgenes de pantalla consistentes; el texto nunca toca el borde.
- El espacio alrededor de la acción primaria es mayor que el de los controles
  secundarios (el aire también jerarquiza).
- En móvil: deja respirar la zona del pulgar; botón inferior con margen 16 y
  safe area; no apiles controles sin separación.
- Si la pantalla queda vacía, no la rellenes con decoración: reorganiza, agrupa o
  deja el aire (un buen vacío es contenido).

### Evita

- Paddings distintos para el mismo rol; secciones con aire desigual sin razón.
- Contenido pegado a safe areas o al borde; filas densas sin separador.
- Rellenar espacio con cards, línea decorativa o icono de relleno.

---

## 2. Jerarquía (Hierarchy)

Una pantalla tiene **un foco primario** y una acción primaria. El orden de lectura
lo crean tamaño, peso, espacio, contraste y posición; el color es el último recurso.

### Reglas

- Un solo foco visual por pantalla; un solo botón primario por bloque visible.
- Tipografía: máximo **3 niveles de énfasis** en una pantalla (título, encabezado de
  grupo y cuerpo); usa los roles de `tokens.md` (`title`, `headline`, `body`, etc.).
- Ordena la jerarquía primero por **tamaño y peso**, después por **espacio** y
  posición; el color/accent solo confirma (≤10 % de superficie).
- Agrupa con encabezados de sección, separadores finos y espacio; no pongas el
  mismo peso a todo.
- Una idea por bloque/pantalla; lo secundario va en `inkSecondary`, body-sm o menor
  contraste, no compitiendo en tamaño.
- En móvil: título a la izquierda, acción principal abajo/al alcance del pulgar,
  acción destructiva separada visualmente.
- Estado vacío: mensaje = foco (titular + frase + CTA), sin competir con otros controles.

### Evita

- Varios acentos o varios botones rellenos a la vez.
- Jerarquía por color únicamente; énfasis múltiple (negrita + color + tamaño) sin necesidad.
- Texto de apoyo del mismo tamaño/peso que el contenido principal.

---

## 3. Grid (12 columnas)

Sistema de **12 columnas** con márgenes y gutter consistentes; en móvil se usa
como rejilla flexible para alinear contenido y escalar a tablet.

### Valores base (ajustables al proyecto)

| Token | Móvil | Tablet |
| --- | --- | --- |
| Márgenes laterales | 16–20 | 24–32 |
| Gutter entre columnas | 12–16 | 16–24 |
| Columnas | 12 (flexibles) | 12 |
| Ancho máximo de contenido | — | texto 680–720; dashboard 1200 |
| Alineación | a los márgenes y al grid | centrado con márgenes |

- Reparto típico en móvil: pantalla completa = 12/12; dos bloques = 6+6; tres
  cifras = 4+4+4; control secundario = 4/12 o 6/12.
- Implementa con flex/porcentajes o utilidades del proyecto; el grid es una guía
  de alineación, no una cuadrícula visible.
- Snap de padding, márgenes y tamaños a la escala de 4 pt.
- En pantallas pequeñas (320) prioriza una columna; no fuerces 12 columnas con
  gutter grande que rompa el contenido.
- Alinea verticalmente títulos, filas y acciones a las mismas líneas; la
  desalineación se lee como error.

### Evita

- Medidas a ojo que rompen la alineación; contenido centrado "aproximado".
- Rejillas con gutter/márgenes distintos en pantallas del mismo flujo.
- Grid decorativo visible o columnas que obliguen a reducir tipografía.

---

## 4. Contraste (Contrast)

El contraste es doble: **tonal** (luminancia/color, WCAG) y **de jerarquía**
(tamaño, peso, espacio). Una interfaz sin contraste se ve plana y es ilegible al
sol o con poca vista.

### Reglas

- WCAG AA: texto normal **≥4.5:1**, texto grande y elementos de UI/iconos **≥3:1**.
  Mide cada pareja de roles con script en todos los temas; pressed/disabled aplican
  opacidad sobre el par base y se verifican en render.
- Texto sobre imagen: scrim/overlay suficiente o evita texto sobre foto.
- Placeholder no sustituye el label; el label visible cumple contraste.
- Ejerza contraste de jerarquía con tamaño, peso y espacio antes de depender del color.
- Estado nunca solo por color: añade icono, texto o forma.
- Acento sobre fondo: verifica el par; el acento no se usa para texto pequeño si
  no garantiza 4.5:1.
- Foco visible con ≥3:1 (útil con teclado/Switch Control).

### Evita

- Gris claro sobre blanco para "ser minimalista"; texto decorativo ilegible.
- Bordes/inputs casi invisibles (bajo 3:1).
- Estimación a ojo de ratios; confiar en un solo tema.

---

## 5. Consistencia (Consistency)

Mismos tokens, mismos componentes, mismos gestos de tacto y mismo vocabulario en
toda la app. El usuario no debe re-aprender cada pantalla; la sorpresa es mínima y
el sistema es predecible.

### Reglas

- Un solo sistema de tokens (color, espacio, tipografía, radios, elevación, motion,
  haptics) usado en todas las vistas; cero valores sueltos.
- Mismos componentes y estados para el mismo rol: todos los primarios iguales,
  todos los campos iguales, todas las filas iguales.
- Mismo mapa de haptics y mismos tiempos de press/estado en cada control.
- Misma familia de iconos, mismo grosor y tamaño; misma voz de copy y nombres de
  conceptos.
- Consistencia **con la plataforma** (iOS/Android): adapta el comportamiento nativo
  (back, ripple, tabs, insets) sin tener dos apps visuales distintas.
- Todo patrón nuevo se documenta en el design system/registro de decisiones.
- Excepciones intencionales (una pantalla especial) se justifican y se mantienen
  dentro de la misma paleta/tipografía/tacto.

### Evita

- Variantes "one-off" de botones, campos o modales por pantalla.
- Duplicar componentes en vez de extender la primitiva.
- Cambiar paddings/radios/haptics según la pantalla sin razón de dominio.
- Consistencia mal entendida: copiar un error en todo el producto; primero define
  el patrón correcto y aplícalo.

---

## Checklist de los cinco fundamentos

- [ ] Espacio: todo en la escala de 4 pt; proximidad y ritmo consistentes.
- [ ] Jerarquía: un foco y un primary por pantalla; máximo 3 niveles de énfasis.
- [ ] Grid: alineación a márgenes/columnas; 6+6, 4+4+4; ancho máximo en tablet.
- [ ] Contraste: AA medido por roles en todos los temas; estados con opacidad verificados en render; no solo color.
- [ ] Consistencia: tokens/componentes/haptics/motion/copy únicos en toda la app.
