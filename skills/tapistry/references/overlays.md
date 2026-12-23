# Overlays y capas

Un overlay es cualquier cosa que se superpone a la pantalla: sheet, dialog, action
sheet, alert nativo, snackbar/toast, tooltip, menú contextual, teclado, FAB y
tab bar. Cada capa tiene una responsabilidad y un orden; si compiten, se rompe el
foco, el back y la lectura del lector de pantalla.

## Elección del contenedor

| Necesidad | Contenedor | Notas |
| --- | --- | --- |
| Tarea corta, contextual, con formulario | `Bottom sheet` | Detents, handle, arrastre + botón cerrar; `accessibilityViewIsModal` |
| Confirmación crítica/destructiva | `Dialog` | Título, explicación, cancelar + destructiva; no formularios |
| Elegir entre 2–5 acciones cortas | `ActionSheet`/menú nativo | Confirma destructivas si hace falta |
| Aviso informativo/éxito | `Snackbar`/`Toast` | Uno a la vez, auto-dismiss ~4 s, opcional "Deshacer" |
| Ayuda contextual breve | `Tooltip` | Tap/press largo, uno a la vez, no para acciones |
| Aviso bloqueante del sistema | `Alert` nativo | Solo si el sistema lo exige o el producto es nativo puro |
| Tarea profunda con ruta | Pantalla/modal full-screen | Ruta propia, back stack y deep link |

- Por defecto: sheet para tareas cortas y dialog para confirmaciones; no uses
  dialog como primera opción para formularios ni sheets para confirmaciones críticas.
- Sigue la convención de plataforma (sheet M3/hig, alert nativo) cuando el producto
  la pide; no mezcles dos estilos de overlay en la misma app.
- Un overlay por vez salvo snackbar/tooltip; si ya hay un sheet abierto, no abras
  otro encima sin cierre explícito del anterior.

## Orden de capas (z-index)

- Define una escala única en el proyecto (p. ej. `base 0` → `tabbar 5` → `scrim 10`
  → `sheet 11` → `dialog 12` → `snackbar 13` → `tooltip 14`).
- El **snackbar** va por encima de sheet/dialog y por debajo de teclado/alert del
  sistema; colócalo sobre la safe area inferior y por encima de tab bar/FAB.
- El **teclado** siempre gana: un campo o botón tapado por el teclado se corrige con
  layout/scroll, no subiendo z-index.
- **FAB** no tapa el último ítem de la lista, la tab bar ni el snackbar; reposiciona
  o oculta durante acciones.
- Evita `zIndex` sueltos por pantalla; usa tokens/constantes del sistema.

## Foco, fondo e interacción

- Al abrir sheet/dialog: bloquea el fondo (`inert`, `pointerEvents="none"` o scrim
  con captura de toque), enfoca el primer control/título y atrapa Tab en teclado
  externo; en iOS `accessibilityViewIsModal`, en Android enfoca el primer elemento.
- Al cerrar: devuelve el foco al disparador y libera el fondo; `Escape` cierra,
  back del sistema cierra, scrim cierra si no hay cambios sin guardar.
- Si el overlay tiene formulario con cambios, el cierre pide confirmación
  (`formularios.md`).
- No uses `Modal` nativo dentro de otro `Modal` sin comprobar el comportamiento en
  iOS/Android; prefiere un portal/root único y un solo estado de overlay abierto.
- El scrim no debe bloquear el lector del contenido que el overlay explica; mantén
  el fondo inerte pero accesible al cerrar.

## Cola y ciclo de vida de avisos

- **Snackbar/Toast:** uno visible a la vez; cola FIFO si llegan varios, o descarta
  los obsoletos. No muestres un snackbar por cada mutación exitosa si el cambio ya
  es evidente.
- Acción "Deshacer" clara, con haptic `light` y confirmación visual; al deshacer
  restaura el estado y anuncia "restaurado".
- **Persistente** para errores recuperables (hasta descartar o reintentar);
  auto-dismiss ~4 s para informativos.
- Anuncia el mensaje con `AccessibilityInfo.announceForAccessibility`/live region;
  no muevas el foco al snackbar salvo que sea una decisión crítica.
- Oculta el snackbar al navegar a otra pantalla si ya no aplica, o mantenlo si es
  global y no tapa acciones.

## Animación y tacto

- Entrada/salida del sheet: spring del sistema (`motion.sheet`), arrastre con
  física y umbral; reduced motion → fade 120 ms o instantáneo.
- Dialog: fade/scale contenido ≤3 %; sin rebotes largos.
- Snackbar: entra desde abajo 180 ms; no bloquea toques del fondo.
- `Escape`/back con animación de salida y limpieza de estado; no dejes overlays
  "fantasma" en el árbol.

## Pruebas y checklist

- [ ] Contenedor elegido según la tabla; sin dialog para formularios ni sheet para
      confirmaciones críticas.
- [ ] Escala de z-index única; snackbar sobre sheet/dialog, bajo teclado/alert.
- [ ] Fondo inerte, foco atrapado, foco devuelto al cerrar; `Escape`/back cierran.
- [ ] Un overlay a la vez; estado de overlay en un solo sitio.
- [ ] Snackbar: cola, auto-dismiss/persistente, acción Deshacer y anuncio accesible.
- [ ] Sheet arrastrable con detents y reduced motion; sin rebotes largos.
- [ ] Probado con teclado, texto grande, lector y en ambas plataformas.
