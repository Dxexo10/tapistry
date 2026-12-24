# Movimiento y gestos

El movimiento existe para explicar cambio de estado, relación espacial o causa y
efecto. Si no explica nada, se elimina. La interfaz usa pocos movimientos, cortos
y consistentes.

## Principios

- **Causal:** lo que entra o sale de la pantalla muestra de dónde viene y a dónde va.
- **Corto:** UI ≤300 ms; press 90 ms; estado 150 ms; transición 250–300 ms.
- **Físico:** springs para soltar controles, arrastrar sheets y snaps; timing
  ease-out para cambios de estado simples.
- **Hilo UI:** animaciones en Reanimated worklets; nunca calculadas con `setState`
  por frame ni con JS-thread blocking.
- **Solo transform y opacity:** jamás animes `width`, `height`, `top`, `left` o
  colores que provoquen layout/paint costoso.
- **Un momento autoral por pantalla** como máximo (p. ej. entrada de un hero
  breve); el resto es funcional.

## Springs y timing de referencia

| Uso | Configuración |
| --- | --- |
| Press-out | `withSpring(0, { damping: 18, stiffness: 320, mass: 0.7 })` |
| Sheet | `withSpring(target, { damping: 20, stiffness: 260, mass: 0.8 })` |
| Snackbar / toast | `withTiming(y, { duration: 180, easing: Easing.out(Easing.cubic) })` |
| Fade de transición | `withTiming(opacity, { duration: 150 })` |
| Reduced motion | `withTiming(1, { duration: 120 })` o estado instantáneo |

- Usa `useReducedMotion()` para saltar transformaciones, parallax y stagger.
- No encadenes más de dos animaciones en un gesto; si suma coreografía, resta.

## Transiciones de pantalla

- Usa la transición nativa del navegador por defecto (iOS push/pop, Android fade
  o shared axis). No inventes transiciones personalizadas que rompan el gesto de
  volver ni cuesten más de 300 ms.
- Modal: sheet para tareas cortas y opcionales; pantalla completa solo si el flujo
  es profundo y tiene URL/ruta propia.
- **Subpágina:** slide/push con dirección y scrim sobre la anterior; vuelve con back
  del sistema y con el botón del header (área táctil ≥44/48). Ver
  [`navegacion.md`](navegacion.md).
- Evita que un sheet se sienta como una segunda app: mismo sistema visual que el
  resto.
- Respeta la dirección: push entra desde el lateral en iOS y vuelve con swipe;
  Android mantiene back/predictive back.
- **Fade inferior/sticky:** el degradado sobre la barra inferior es estático (no
  animes el contenido bajo él); al colapsar un header grande usa `useAnimatedScrollHandler`
  en worklet, no `setState` por frame.
- **Pressed con profundidad:** si usas una variante visual de "hundirse" (sombra
  interior/cambio de tono sutil), limítala a 90–150 ms, sin rebotes ni sombras
  decorativas persistentes; reduced motion usa cambio de tono o opacidad.

## Gestos

Usa `react-native-gesture-handler` con declarative API (`Gesture.Pan()`,
`Gesture.Tap()`, `Gesture.LongPress()`, `Gesture.Fling()`), y `GestureDetector`.

- **Umbral:** confirma el gesto tras 8–12 px o 150 ms para no competir con el tap.
- **Cancelación:** si el dedo sale del área o se cancela, vuelve al estado inicial
  sin ejecutar la acción.
- **Velocidad:** usa `Fling`/velocidad para el snap; no esperes a que el dedo se
  detenga.
- **Solo gestos con atajo visible:** si un gesto no tiene alternativa (botón/menú),
  añádela por accesibilidad (WCAG 2.5.7).
- **No secuestres el gesto del sistema:** back swipe desde el borde iOS, predictive
  back de Android, scroll vertical general, pull-to-refresh.
- **Swipe actions:** solo acciones secundarias; destructiva con confirmación o
  undo; no la primera acción primaria.
- **Long press:** feedback visual al umbral (400–500 ms) + haptic `Light`; incluida
  alternativa si reemplaza a un botón.

## Sheets arrastrables

- Detents fijos (p. ej. 40 % y 90 %); arrastre con spring; cierre por arrastre,
  botón atrás y gesto del sistema.
- Handle visible; cabecera con título y acción de cierre accesible.
- Respeta safe areas; el contenido scrollea dentro del sheet, no empuja la pantalla.
- Un solo sheet activo; evita sheets sobre sheets.

## Parallax y scroll

- Parallax decorativo solo si el brief lo pide y con amplitud mínima (<16 px); se
  desactiva con reduced motion.
- Encabezado que se colapsa al scrollear: usa `useAnimatedScrollHandler` en worklet;
  evita recalcular en JS en cada frame.
- No añadas efectos de blur/scaling de cabecera sin medir el coste.

## Movimiento reducido

- Detecta `useReducedMotion()` o `AccessibilityInfo.isReduceMotionEnabled` y escucha
  cambios (`addEventListener('reduceMotionChanged')`).
- Reemplaza scale/parallax/slide por fade de 120 ms o cambio instantáneo.
- Conserva siempre la señal de estado (texto, icono, layout) aunque no haya animación.
- No elimines el feedback táctil/haptic por reduced motion; son canales distintos.

## Checklist

- [ ] Cada animación explica estado, espacio o causa.
- [ ] Duraciones dentro de tokens; nada >300 ms en UI.
- [ ] Solo transform/opacity; sin layout animation costosa.
- [ ] Gestos con umbral, cancelación y alternativa accesible.
- [ ] Back gestures del sistema respetados.
- [ ] Reduced motion implementado y probado.
- [ ] Sheet con detents, handle y safe areas.
