# Patrones de interacción móvil

Reglas propias de tacto, gesto, movimiento y accesibilidad para cinco patrones
que aparecen en casi toda app móvil. Se apoyan en `tokens.md` y `tacto.md`.

| Patrón | Para qué | Gesto clave | Haptic clave | Alternativa accesible |
| --- | --- | --- | --- | --- |
| Tab Bar | Navegación de nivel superior | Tap | `selection` al cambiar | Tabs con label/estado |
| Bottom sheet | Tarea corta y contextual | Arrastre + tap | Ninguno continuo; `light` al soltar | Botón cerrar |
| Swipe Cards | Decidir uno a uno sobre un mazo | Pan horizontal | `medium` al decidir | Botones aceptar/rechazar |
| Onboarding Carousel | Orientación breve del primer uso | Swipe de páginas | `selection` por página | Botones siguiente/atrás |
| Floating Action Button | Acción primaria única de la pantalla | Tap (o expandir) | `medium` | Botón con label |

---

## 01. Tab Bar

**Propósito:** navegación principal entre 3–5 secciones de nivel superior. No es
una barra de acciones ni un menú de ajustes.

### Anatomía

- 3–5 tabs. Cada tab: icono 24 + label corta (visible siempre, no solo el activo).
- Altura con safe area inferior; el área táctil ocupa todo el alto de la barra.
- Estado activo: color de texto/icono + indicador o peso; inactivo en `inkSecondary`.
- Badge de conteo opcional, texto no solo color; máx. 2 dígitos o "99+".
- Fondo: superficie del sistema; sin sombra recargada; separador fino o elevación
  0. En iOS puede ser translúcido/material si el proyecto lo usa.

### Interacción y tacto

- Tap cambia de tab inmediatamente (sin animación de espera).
- `selection` haptic **solo** al cambiar de sección; re-tocar el tab activo no vibra.
- Re-tocar el tab activo: opcionalmente hace scroll-to-top de su lista (patrón
  estándar); no dispara haptic.
- Press state de 90 ms vía `TactilePressable`/equivalente; sin ripple en iOS.
- Long press: solo si hay una acción conocida (p. ej. menú rápido); nunca por defecto.

### Movimiento

- Cambio de tab: instantáneo o transición nativa de la plataforma; no uses slides
  personalizados pesados.
- Indicador activo: cambio de opacidad/color 150 ms; no animaciones de rebote.
- Ocultar la barra al scrollear solo en contenido profundo (iOS), nunca en nivel
  raíz; si se oculta, vuelve al subir. Reduced motion: sin parallax.

### Plataforma y accesibilidad

- iOS: tab bar inferior, respeta safe area y swipe-back dentro de cada tab.
- Android: `NavigationBar` Material 3, edge-to-edge con insets correctos.
- Rol `tab`, contenedor `tablist` si aplica, `accessibilityState={{ selected }}`;
  label con el nombre de la sección.
- Contraste activo/inactivo ≥4.5:1 para el label; icono ≥3:1.
- Estado y scroll de cada tab se preservan al alternar.

### Evita

- Más de 5 tabs; tabs con iconos sin label; acción primaria como tab.
- Sin indicador de activo; haptic en cada tap; barra tapando contenido sin inset.
- Re-crear todo el navegador al cambiar de tab.

---

## 02. Bottom sheet

**Propósito:** tarea corta, contextual y opcional desde la pantalla actual (filtros,
selector, detalle rápido, confirmación ligera). No es la primera opción para
formularios largos ni para navegación profunda.

### Anatomía

- Backdrop con scrim (≤30 % de opacidad) que bloquea interacción de fondo.
- Handle visible + cabecera con título y botón cerrar accesible.
- Detents: p. ej. `40 %` y `90 %`, o una altura fija; no más de dos por sheet.
- Contenido scrolleable propio; footer opcional con acción primaria y safe area.
- Radios superiores 12–16; sombra/elevación solo en el sheet, no en sus hijos.

### Gestos y tacto

- Arrastre desde el handle/cabecera (o toda la superficie si no hay scroll conflictivo);
  cierre con velocidad (fling) o al cruzar el umbral; retorno con spring
  `{ damping: 20, stiffness: 260, mass: 0.8 }`.
- Tap en backdrop cierra, salvo que el sheet esté ejecutando una acción crítica
  en curso (entonces deshabilita el cierre o pide confirmación).
- Botón cerrar y gesto del sistema son **siempre** alternativa al arrastre.
- Haptics: ninguno continuo durante el arrastre; `light` opcional al asentarse en
  un detent; `medium` si contiene confirmación de una acción primaria.
- Reduced motion: aparece/desaparece con fade 120 ms o instantáneo, sin spring.

### Teclado y estados

- Si hay inputs: el sheet se eleva con el teclado
  (`KeyboardAvoidingView`/insets) sin tapar el campo; el contenido scrollea.
- Carga con skeleton; error con reintento; vacío con mensaje y acción.
- Un solo sheet activo; nunca sheet sobre sheet.

### Accesibilidad

- `accessibilityViewIsModal` (iOS) / foco inicial en título o primer control;
  trampa de foco dentro; `Escape` cierra; al cerrar devuelve el foco al disparador.
- Botón cerrar con `accessibilityLabel="Cerrar"`; título como `header`.
- El gesto de arrastre tiene alternativa (botón/back); anuncia apertura/cierre.
- Targets 44/48; safe area inferior; contraste medido con backdrop.

### Plataforma

- iOS: detents nativos o librería de sheet; grabber y swipe-to-dismiss.
- Android: Material 3 bottom sheet; edge-to-edge insets; back cierra el sheet.
- Evita reconstruir el sheet en cada render; mantén su estado estable.

### Evita

- Sheets anidados; sheet sin cabecera/cierre; arrastre como única salida.
- Formularios largos que pertenecen a una pantalla; scroll infinito dentro del sheet.
- Teclado tapando el campo; gaps sin respetar la safe area.

---

## 03. Swipe Cards

**Propósito:** decidir o clasificar elementos uno a uno sobre un mazo (evaluar
opciones, triage, recomendaciones). No sirve para listas densas: esas usan lista
virtualizada.

### Anatomía

- Mazo visible de 2–3 cartas (la siguiente asoma en el borde) + carta superior
  arrastrable.
- Fila de acciones alternativa (rechazar / aceptar) siempre visible.
- Opcional: contador de progreso ("2 de 8") y "Deshacer" tras una decisión.
- Cada carta: contenido claro con un foco; sin scroll interno salvo casos justificados.

### Gestos y movimiento

- Gesto `Pan` en la carta superior con `GestureDetector`.
- Eje horizontal dominante; si el contenido tiene scroll vertical, permite que el
  scroll gane cuando el arrastre es claramente vertical (lock de eje).
- Rotación derivada del desplazamiento horizontal, acotada a ±12°; interpolación
  con `useAnimatedStyle` en el hilo UI.
- Umbral de decisión: ~30–35 % del ancho **o** velocidad de fling superior al umbral;
  al surgir, lanza la carta fuera con spring/timing; si no, retorno con spring
  (`damping 18, stiffness 320, mass 0.7`).
- Haptics: `medium` al cruzar la decisión (o `light` si el flujo es muy rápido);
  `light` al deshacer. Ninguno por píxel arrastrado.
- Reduced motion: sin rotación ni lanzamiento amplio; transición de fade/deslizamiento
  corto y decisión por botón.

### Estados y rendimiento

- Tras decidir: carta sale del mazo, la siguiente entra; si el mazo se vacía,
  estado vacío con acción ("Reiniciar" o volver).
- Solo la carta superior se anima; las demás estáticas; imágenes optimizadas.
- No re-renderices todo el mazo en cada frame; shared values para x/rotación.

### Accesibilidad (crítico)

- Los botones aceptar/rechazar son la vía principal para lectores; el swipe es un
  atajo, no la única interacción (WCAG 2.5.7).
- Anuncia el cambio de carta y la posición ("Carta 2 de 8, [título]").
- Cada acción con `accessibilityRole="button"` y label que incluya el objeto.
- Foco tras decidir: al siguiente botón/carta; no pierdas el foco en la nada.
- Áreas de los botones 44/48 aunque los iconos sean menores.

### Evita

- Show de gestos como único control; sin deshacer tras decisiones destructivas.
- Umbral demasiado sensible o rotación en JS thread.
- Cartas con scroll interno que compiten con el gesto; sin estado vacío final.
- Animar shadows/blur en las cartas; re-render del mazo por cada frame.

---

## 04. Onboarding Carousel

**Propósito:** orientar en el primer uso con 2–3 ideas; no es un muro de marketing.
Debe ser breve, opcional y llevarse de forma natural hacia la primera tarea.

### Anatomía

- 2–3 páginas (máximo 3 recomendado); cada una: titular corto, una frase de apoyo
  y una ilustración/visual simple o nativo.
- Indicadores de página (dots) discretos: 8–10 pt, activo con color/anchura; no
  son el único indicador de avance.
- Acción primaria: "Siguiente" y "Empezar" en la última; "Saltar" siempre visible
  mientras no sea la última página.
- Ningún permiso se pide al abrir; se pide en contexto con explicación breve.

### Interacción y movimiento

- Pager horizontal con snap; swipe simple; los botones actualizan el estado.
- `selection` haptic al cambiar de página; `medium` en la acción final (Empezar).
- Dots con cambio de ancho/opacidad 150 ms; sin autoplay.
- Parallax leve opcional (≤16 px) y desactivado con reduced motion.
- Reduced motion: transición de fade de 120 ms; sin parallax ni scale.
- Persiste "onboarding completado" y no lo vuelvas a mostrar nunca (salvo reinicio de sesión).

### Accesibilidad

- Cada página es un grupo accesible; anuncia "Paso 2 de 3" al cambiar.
- Los botones son la alternativa al swipe; targets 44/48; labels claros.
- Dots decorativos fuera del orden de lectura (`importantForAccessibility="no"`/
  `accessibilityElementsHidden`).
- Dynamic Type: texto no se corta; sin alturas fijas; visual se adapta.
- Contraste medido; el skip no compite visualmente con el CTA primario.

### Evita

- Autoplay o movimiento continuo; más de 3–4 slides; sin "Saltar".
- Swipe como única forma de avanzar; re-mostrar tras completar.
- Promesas, cifras o testimonios inventados; capturas falsas de la app.
- Pedir permisos o login antes de explicar su valor.

---

## 05. Floating Action Button (FAB)

**Propósito:** una única acción primaria de la pantalla (normalmente "Crear").
No es para filtros, ajustes ni acciones secundarias.

### Anatomía

- Un solo FAB por pantalla. Contenedor 56 dp; icono 24 centrado; versión extendida
  con label cuando la acción no es obvia.
- Posición: esquina inferior derecha, por encima de la Tab Bar/safe area y con
  margen de 16–24; nunca solapando un botón primario de la misma pantalla.
- Fondo con acento (único acento; no compite con otro FAB ni con el header).
- Si expande un speed dial: 2–4 acciones como máximo, etiquetadas, con scrim
  opcional y cierre por tap fuera/Escape.

### Interacción y tacto

- Tap: press feedback de 90 ms (scale 0.97/opacity 0.92) + `medium` haptic (es la
  acción primaria de la pantalla).
- Expandir/colapsar: icono hace crossfade o gira 45° en 150 ms; hijos entran en
  stagger 30–50 ms; `selection` haptic en cada consulta de hijo, no al abrir.
- Estado loading: spinner en el lugar del icono, tamaño estable, disabled mientras
  procesa; haptic de resultado al terminar.
- Disabled: opacidad 0.4, sin press state ni haptic.

### Movimiento y plataforma

- Entrada/salida: scale 0.9→1 + fade 150 ms, sin rebote; nunca animar sombra.
- Ocultar al scrollear hacia abajo y mostrar al subir es opcional y solo si no
  molesta; reduced motion → fade simple.
- Android: Material 3 FAB (primary container) con edge-to-edge insets.
- iOS: no es un patrón obligatorio de HIG; úsalo si el producto lo necesita, con
  misma jerarquía y respetando la safe area.
- Reposiciónalo por encima de snackbars y de la barra de teclado si aparecen.

### Accesibilidad

- `accessibilityRole="button"` + `accessibilityLabel` con la acción concreta
  ("Crear proyecto"), aunque sea solo icono.
- Si es speed dial: `accessibilityState={{ expanded }}` en el disparador; cada hijo
  con label; orden de foco lógico; `Escape` cierra y devuelve foco al FAB.
- Target ≥56 dp; contraste icono/fondo ≥3:1 (texto ≥4.5:1).
- El FAB no es la única forma de llegar a la acción: el flujo también debe existir
  en la pantalla/estado vacío.

### Evita

- Más de un FAB por pantalla; FAB duplicando un botón primario visible.
- FAB tapando la Tab Bar, el último ítem de una lista o un snackbar.
- Icono sin label accesible; speed dial con muchas opciones o submenús.
- Abrir un modal directamente desde el FAB sin transición clara; sin feedback al pulsar.

---

## Checklist común de los cinco patrones

- [ ] Propósito correcto: navegación (Tab Bar), tarea contextual (sheet), decisión
      (Swipe Cards), orientación (Carousel), acción primaria (FAB).
- [ ] Press feedback inmediato; haptic según el mapa; nada en scroll/disabled.
- [ ] Gesto con alternativa de botón/menú y cierre accesible (Escape/back).
- [ ] Safe areas, teclado y texto grande verificados.
- [ ] Reduced motion implementado; sin animación decorativa.
- [ ] Roles, labels, estados y foco anunciados a lectores.
- [ ] Foco devuelto al disparador al cerrar overlays.
- [ ] Rendimiento: solo transform/opacity, hilo UI, sin re-render por frame.
- [ ] Estados vacío, error y carga donde aplique.
