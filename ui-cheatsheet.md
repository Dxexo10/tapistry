# Tapistry — UI cheatsheet

Referencia rápida para pantallas móviles serias, minimalistas y táctiles.
Detalle en [`skills/tapistry/SKILL.md`](skills/tapistry/SKILL.md).

## Contrato de tacto (no negociable)

- Respuesta en el **primer contacto**: press-in con `withTiming(1, 90ms)`.
- Al soltar: `withSpring(0, { damping: 18, stiffness: 320, mass: 0.7 })`.
- Press state por defecto: `scale 0.97` + `opacity 0.92` (solo transform/opacity).
- El visual puede encogerse; el **área de toque no** (nunca muevas el layout).
- Estados: default · pressed · focus · disabled · loading · error · selected.
- Disabled: `opacity 0.4`, sin scale, sin haptic.
- Loading: spinner en el lugar del icono, **ancho estable**, sin haptic repetido.

## Mapa de haptics

| Gesto / acción | Haptic (expo-haptics) |
| --- | --- |
| Tab, segmento, chip, picker | `selectionAsync` |
| Toggle / switch / botón secundario | `impactAsync(Light)` |
| Acción primaria / confirmar | `impactAsync(Medium)` |
| Destructivo confirmado | `impactAsync(Heavy)` (raro) |
| Soltar un ítem arrastrado en su sitio | `impactAsync(Medium)` |
| Éxito / error / advertencia | `notificationAsync(Success/Warning/Error)` |
| Scroll, teclado, repetición <150 ms, disabled | **nunca** |

Un haptic por intención. El haptic nunca es el único feedback.

## Targets y tipografía

- Touch: **44 pt iOS / 48 dp Android**; mínimo WCAG 24 CSS px; `hitSlop` en iconos.
- Separación mínima entre targets: 8.
- Escala de tipo: display 34 · title 28/22 · headline 17 · body 15–17 · caption 12–13.
- Cifras con `tabular-nums`; soporta Dynamic Type (`allowFontScaling`).
- Line-height 1.2–1.4; sin `clamp`; no bajes la letra para que quepa.

## Espaciado, forma y color

- Grid de **4 pt**; márgenes de pantalla 16–20; aire entre secciones 24–32.
- Radios: 8 campos · 12 tarjetas/sheets · full solo para pills/avatares.
- Borde 1 px o sombra: elevación una sola vez; mínimo nivel de elevación.
- `border` es filete decorativo; `fieldBorder` (campos/controles) debe cumplir ≥3:1.
- Tema claro por defecto; oscuro solo pedido, derivado de tokens semánticos.
- Un solo acento (≤10 % de la pantalla); contraste AA 4.5:1 / 3:1 medido con script.

## Abreviaturas de animación

- Press-in 90 ms · estado 150 ms · transición de pantalla 250–300 ms.
- Solo `transform` y `opacity`; springs para soltar y sheets.
- `useReducedMotion`: sin scale/parallax; fade 120 ms o estado instantáneo.

## Accesibilidad

- `accessibilityRole` + `accessibilityLabel` + `accessibilityState` en cada control.
- No dependas del color: estado = color + icono + texto.
- VoiceOver/TalkBack, texto grande, un solo pulgar y teclado externo verificados.
- Arrastre/swipe siempre con alternativa accesible (menú o botón).

## Fundamentos visuales

- **Espaciado (Whitespace):** grid 4 pt; relacionados 8–12, grupos 24–32, márgenes
  16–20; el aire no se rellena.
- **Jerarquía (Hierarchy):** un foco y un primary por pantalla; tamaño > peso >
  espacio > color; máximo 3 niveles de énfasis.
- **Grid (12 columnas):** márgenes 16–20, gutter 12–16; 12 / 6+6 / 4+4+4; ancho
  máximo de contenido en tablet.
- **Contraste (Contrast):** AA 4.5:1 / 3:1 medido por roles en cada tema con
  script; estados con opacidad verificados en render; jerarquía también por
  tamaño/espacio; nunca solo color.
- **Consistencia (Consistency):** mismos tokens, componentes, haptics, motion y copy
  en toda la app y convención de plataforma.

## Patrones especiales

- **Tab Bar:** 3–5 tabs con icono + label; `selection` solo al cambiar; estado
  activo claro y safe area.
- **Bottom sheet:** detents, handle y botón cerrar (alternativa al arrastre); no
  anidar; teclado y safe area resueltos.
- **Swipe Cards:** umbral ~1/3 del ancho o velocidad; haptic `medium` al decidir;
  botones alternativos y "Deshacer".
- **Onboarding Carousel:** ≤3 páginas, "Saltar" visible, sin autoplay; anuncia
  "Paso X de Y"; no pedir permisos al inicio.
- **FAB:** uno por pantalla, 56 dp, acción primaria, haptic `medium`;
  `accessibilityLabel` con la acción concreta.

## Componentes con regla

- **Badge:** estado o categoría con texto; nunca solo color; contador máx. "99+".
- **Tooltip:** ayuda contextual breve y no crítica, tap o press largo; uno a la
  vez; si es largo o tiene acción usa Sheet/Dialog.
- **Skeleton:** reproduce el layout real; pulso 1.5 s o estático con reduced motion.
- **Snackbar / Toast:** uno a la vez, sobre safe area inferior, auto-dismiss ~4 s
  (errores persistentes hasta descartar), anunciado al lector, acción opcional.
- **Modal:** Sheet para tareas cortas; Dialog solo confirmación crítica; nunca como
  primera opción para un formulario.

## Bans

- Gradiente de texto, glass/blur decorativo, tarjetas anidadas.
- Borde de color lateral > 1 px; borde + sombra a la vez.
- Emoji como icono; fuentes distintas por familia sin razón.
- Spinner centrado en el contenido; modal como primera opción.
- Haptic en scroll, teclado o cada tap; animación decorativa en bucle.
- Datos, cifras o claims inventados.

## Definition of Done rápida

- [ ] Tarea primaria resuelta; un foco claro por pantalla.
- [ ] Press feedback en todo interactivo; haptic según el mapa.
- [ ] Estados: loading, vacío, error, sin permiso, offline.
- [ ] 320/375/430 px, safe areas, teclado, Dynamic Type.
- [ ] Contraste medido; reduced motion; VoiceOver/TalkBack.
- [ ] Lint, typecheck, tests y build pasan (o se declara).
