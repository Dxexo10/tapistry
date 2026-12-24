# Navegación móvil

Estructura, headers, transiciones, insets y deep links. Usa espaciado y tacto de
`tokens.md`/`tacto.md`. Convenciones familiares y orden de acciones en
[`leyes-ux.md`](leyes-ux.md) (ley de Jakob y posición serial).

## Estructura de navegación

- **Tabs (3–5)** para nivel superior; **stack** dentro de cada tab; **sheet/modal**
  para tareas enfocadas.
- Nunca metas navegación secundaria en un drawer si puede vivir en tabs o ajustes.
- Cada pantalla tiene ruta real y entrada en la navegación; sin pantallas ficticias
  ni botones simulados.
- **Expo Router** (archivo/rutas) o **React Navigation** (navigators tipados):
  sigue el que ya tenga el proyecto. Tipa los params de ruta.
- Estado de navegación profundo: conserva el estado de cada tab al alternar; no
  remontes pantallas sin razón.
- Evita navigators anidados innecesarios que confundan el back o dupliquen headers.

Ejemplo de estructura con Expo Router:

```text
app/
├── _layout.tsx              providers + stack raíz
├── (tabs)/
│   ├── _layout.tsx          tab bar
│   ├── index.tsx            inicio
│   ├── projects.tsx
│   └── settings.tsx
├── projects/
│   └── [id].tsx             detalle en stack
└── modal/
    └── filters.tsx          sheet/modal
```

## Headers

- Usa el header nativo por defecto (respeta back swipe y convenciones); evita
  reinventarlo salvo que la marca lo justifique.
- iOS: título centrado o large title si corresponde; acción primaria a la derecha;
  back con chevron y swipe desde el borde.
- Android: título alineado a la izquierda; back del sistema; acciones a la derecha.
- Las acciones del header usan `IconButton` con `accessibilityLabel`.
- Títulos largos: truncación con elipsis; no reduzcas la fuente para que quepan.
- Insets: el header respeta el status bar/notch; en Android edge-to-edge calcula
  el padding superior con `useSafeAreaInsets`.
- Si hay buscador o filtros, no los apiles en el header: usa una barra debajo o un sheet.

## Transiciones y gestos

- Transición nativa por defecto (push/pop en iOS, fade/shared axis en Android).
- No personalices la transición de forma que rompa el swipe-back o el predictive back.
- Sheet para tareas cortas; modal full-screen para flujos profundos con ruta.
- `animation` estándar 250–300 ms; no uses animaciones de entrada largas en cada push.
- Reduced motion: la navegación puede seguir usando la transición del sistema; no
  añadas parallax ni otras coreografías.

## Insets y barras

- Usa `SafeAreaProvider` + `useSafeAreaInsets` (o `SafeAreaView` de la librería del
  proyecto); no uses valores mágicos fijos.
- Bottom: barra de acción fija por encima del home indicator (34 pt iOS /
  gesture bar Android); el scroll debe poder ver el último elemento (padding
  inferior igual a la barra + inset).
- Top: header/status bar; evita solapamientos con contenido sticky.
- Teclado: `KeyboardAvoidingView` (iOS `padding`, Android `height`/ajuste nativo) o
  `automaticallyAdjustKeyboardInsets` en ScrollView; el campo activo nunca debe
  quedar tapado por el teclado. Matriz completa y foco de campos en
  [`teclado-y-formularios.md`](teclado-y-formularios.md).
- En Android edge-to-edge (API 35+): configura `edgeToEdgeEnabled` y consume insets
  en las barras; no pintes contenido bajo la barra de navegación sin padding.

## Back y salida

- **iOS:** swipe desde el borde izquierdo y botón back; no interceptes salvo
  protección de cambios sin guardar (confirmación) con `usePreventRemove`/guard.
- **Android:** botón/gesto back y predictive back; `BackHandler` solo para
  confirmaciones o limpieza real; nunca para bloquear la salida sin motivo.
- Al volver, conserva scroll y filtros; no recargues si los datos siguen frescos.
- El detalle de guards, back stack y restauración está en
  [`enrutado-deep-links.md`](enrutado-deep-links.md).

## Deep links

- Define esquema/URL universal y rutas tipadas (`/projects/[id]`).
- Valida el destino: si falta sesión o permiso, redirige con contexto, no a una
  pantalla en blanco.
- Si el link abre una pantalla profunda, construye un back stack coherente (p. ej.
  tab → lista → detalle) para que back no cierre la app de golpe.
- Prueba en iOS/Android con deep link completo; documenta el esquema en el proyecto.
- Configuración de `scheme`, universal links/App Links, cold start, guards y
  validación de params: [`enrutado-deep-links.md`](enrutado-deep-links.md).

## Shell de pantalla móvil

- **Barras fijas:** header y tab bar/barra de acción permanecen fijas; el contenido
  scrollea por debajo con `padding` inferior igual a la barra + inset y `padding`
  superior para el header/status bar. El último elemento debe poder verse completo
  al final del scroll.
- **Fade inferior:** si el contenido pasa por debajo de una barra fija y se corta en
  seco, añade un degradado corto (24–48 pt) del color de fondo/superficie hacia
  transparente entre el contenido y la barra; `pointerEvents="none"` y sin bloquear
  el scroll. No lo uses como decoración en pantallas sin contenido bajo una barra.
- **Header sticky:** fondo sólido o degradado del mismo token que la pantalla, respeta
  el inset superior y no tapa el foco; al colapsar un título grande usa la transición
  nativa, no una coreografía propia. Las acciones siguen siendo accesibles y de 44/48.
- **Barra inferior fija:** tab bar con 3–5 tabs y estado activo claro; no flota sin
  insets ni se oculta al scrollear en nivel raíz (solo en contenido profundo y
  volviendo al subir, según `patrones-interaccion.md`).
- **Con barra oscura/translúcida:** comprueba contraste de iconos y texto sobre el
  contenido al que se superpone; si el contraste depende del contenido, usa una
  superficie opaca o un scrim de transición.

## Navegación a subpágina

- Entrada con dirección (slide/push nativo) y **scrim/overlay** sobre la pantalla
  anterior (≤30 % de opacidad) si queda detrás; el fondo queda inerte y el foco va a
  la nueva pantalla/chrome.
- El **botón back** vive en el header y tiene área táctil completa de 44/48; no
  hagas que el usuario acierte solo en la flecha. `Escape`/back del sistema vuelven.
- La subpágina tiene título y ruta real (ver `enrutado-de-deep-links.md`), y el
  back stack debe reflejar la jerarquía (dashboard → subpágina) para que volver no
  cierre la app.
- Animación estándar de 250–300 ms; reduced motion → fade 120 ms o instantánea.
  Evita animaciones de entrada que retrasen el `onPress` o bloqueen el gesto de
  volver.
- Si el flujo es modal (tarea corta), usa `Sheet`/modal nativo y no apiles scrims;
  un solo overlay activo a la vez.
- No copies transiciones de marca ajenas: usa la convención de la plataforma y la
  dirección del sistema.

## Accesibilidad de navegación

- Anuncia el cambio de pantalla (`AccessibilityInfo.announceForAccessibility` o
  equivalente del framework) y mueve el foco al título si el lector no lo hace.
- Tabs: `accessibilityRole="tab"` y estado `selected`; el contenedor es tablist si
  aplica.
- Header back con label "Volver"; acciones con nombre de la acción.
- Evita gestos sin alternativa; todo gesto de navegación tiene ruta/botón.
- Orden de foco lógico y visible con teclado externo; `Escape` cierra sheets.

## Checklist

- [ ] Tabs 3–5, stack por tab, sheet para tareas cortas.
- [ ] Rutas reales, tipadas, con deep link probado.
- [ ] Back/swipe del sistema funcionando; cambios sin guardar protegidos.
- [ ] Safe areas superior/inferior y teclado resueltos.
- [ ] Header nativo y acciones accesibles.
- [ ] Estado y scroll de cada tab preservados al alternar.
- [ ] Barras fijas con padding de scroll correcto; fade inferior solo cuando hay
      contenido bajo la barra y sin bloquear toques.
- [ ] Subpágina con scrim/back stack coherente y back con área táctil 44/48.
