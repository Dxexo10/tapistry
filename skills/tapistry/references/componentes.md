# Componentes y primitivas

Inventario mínimo y reglas. Los nombres son de referencia; adáptalos al proyecto
y reutiliza lo que ya exista. Los patrones de interacción (Tab Bar, Bottom sheet,
Swipe Cards, Onboarding Carousel y FAB) tienen reglas propias en
[`patrones-interaccion.md`](patrones-interaccion.md).

## Capas

```text
features/**          pantallas, componentes de dominio, hooks
components/ui/**     primitivas: Text, Icon, Button, TextField, ListItem...
components/shared/** piezas compartidas del producto
domain/**            modelos y reglas puras
data/**              contratos + adaptadores mock/HTTP
lib/**               tokens, labels, formatos, utilidades
app/**               router, providers, layout
```

- Primitivas accesibles primero; componentes de producto después; dominio local al
  final. No crees un componente paralelo si el repo ya tiene el patrón.
- Cada primitiva expone `accessibilityLabel`/states cuando corresponde y `testID`
  cuando el proyecto lo use.

## Inventario mínimo

| Componente | Notas |
| --- | --- |
| `Text` | Variantes de la escala tipográfica; `tabular-nums` para cifras |
| `Icon` | Misma familia, 24 pt, trazo consistente; decorativo `aria-hidden` |
| `TactilePressable` | Base con press feedback + haptic (ver `tacto.md`) |
| `Button` | Variantes: primary, secondary, ghost, destructive |
| `IconButton` | 44/48 de área; `hitSlop` si el glifo es menor |
| `FAB` | Acción primaria única; reglas en [`patrones-interaccion.md`](patrones-interaccion.md) |
| `TextField` / `TextArea` | Label visible, error, ayuda, estados |
| `Select` / `Picker` | Sheet nativo o lista con búsqueda |
| `Switch` / `Checkbox` / `Radio` | Estado + label + haptic de toggle |
| `SegmentedControl` / `Chip` | Selección con `selection` haptic |
| `ListItem` | 56 pt mínimo, leading/trailing, filete |
| `Divider` | Filete de 1 px; no caja |
| `Badge` | Estado textual, no solo color |
| `Tooltip` | Ayuda contextual breve; no para acciones ni datos críticos |
| `Skeleton` | Coincide con el layout final; reduced motion |
| `Sheet` | Detents, handle, drag, safe area |
| `Dialog` | Solo confirmación crítica |
| `Snackbar` / `Toast` | UNA visible, auto-dismiss 4 s, anunciada |
| `TabBar` | 3–5 tabs; icono + label; estado activo claro |
| `Header` | Título, back, acciones; insets correctos |

## Reglas por componente

**Button**

- Variantes: `primary` (acento relleno, haptic `medium`), `secondary` (superficie
  con borde, `light`), `ghost` (solo texto/icono, `light`), `destructive` (danger +
  confirmación, `heavy` al confirmar; raro).
- Alturas mínimas 44 pt iOS / 48 dp Android; padding horizontal 16–20.
- `loading` deshabilita, muestra spinner en el lugar del icono y mantiene el ancho.
- Label con verbo concreto; sin mayúsculas forzadas si no son estilo del producto.
- Un solo primary por bloque visible.

**IconButton**

- Área táctil 44/48 aunque el icono mida 20–24; `hitSlop` no visible.
- Siempre `accessibilityLabel` (el icono solo no comunica).
- Haptic `light`; estado pressed como cualquier control.

**TextField**

- Label **siempre visible** encima (no solo placeholder).
- Altura mínima 44/48, padding interno 12–14, radio 8.
- Props: `keyboardType`, `inputMode`, `autoComplete`/`textContentType`,
  `returnKeyType`, `autoCapitalize` correctos; `clearButtonMode` si aplica.
- Validación al salir del campo y al enviar; error debajo del campo con texto +
  icono; anunciar al lector.
- Foco visible (anillo 2–3 px); `accessibilityLabel` incluye el label.
- En error no cambies la altura; reserva espacio si el mensaje puede aparecer.

**Switch / checkbox / radio**

- Área táctil completa de la fila; label a la izquierda.
- Cambio de estado inmediato + haptic `light` (no `selection` si es toggle).
- `accessibilityRole="switch"` y `accessibilityState={{ checked }}`.
- No uses switch para acciones que requieren confirmación o guardado posterior sin
  indicarlo (guarda al instante o muestra estado "guardando").

**ListItem**

- Altura mínima 56; leading opcional (avatar/icono), título, subtítulo opcional,
  trailing (valor/chevron/acción).
- El filete separador se sangra al texto, no de borde a borde si hay leading.
- Press state con `light` si abre navegación; en filas de ajuste el haptic va al
  cambiar el valor, no en cada tap del contenedor.
- No conviertas filas en tarjetas con sombra.

**Chip / SegmentedControl**

- Selección con haptic `selection`; estado seleccionado por relleno/indicador +
  `accessibilityState={{ selected }}`.
- Un chip quita filtro con tap en su X (área 44/48 aunque visible sea menor).
- SegmentedControl: 2–4 opciones; si son más, usa sheet/list.

**Sheet**

- Detents fijos; arrastre y cierre claros; handle visual.
- Cabecera: título + cierre; contenido scrolleable; safe area inferior.
- Bloquea el fondo e impide scroll de la pantalla trasera.
- `accessibilityViewIsModal` en iOS; en Android enfoca el primer elemento del sheet.
- Preferible a un modal full-screen para tareas cortas.

**Dialog**

- Solo para confirmaciones críticas o destructivas; no como modal de formulario.
- Título, breve explicación, acción cancelar y acción destructiva.
- Acción destructiva con `heavy` haptic al confirmar y, si posible, alternativa de undo.

**Badge**

- Comunica estado o categoría con texto visible; nunca solo color o forma.
- Contraste AA en su texto; si es contador, máx. 2 dígitos o "99+".
- No sustituye un título ni decora cada fila; úsalo donde distingue estado real.
- `accessibilityLabel` que incluya el estado ("3 sin leer", "Activo").

**Tooltip**

- Solo para ayuda contextual breve y no crítica (icono sin label visible, ayuda
  de un control); nunca para acciones, errores ni información que haga falta sí o sí.
- Aparece tras press largo o tap en el icono de ayuda (no en hover, que no existe
  en táctil); se descarta al tocar fuera o tras ~4 s.
- Un Tooltip visible a la vez; ancla cerca del control sin tapar el contenido
  que explica; respeta RTL y safe area.
- En móvil, si es texto de 2+ frases o tiene acción, usa Sheet/Dialog en su lugar.
- Anuncia el contenido al lector y mantén siempre `accessibilityLabel` en el
  control que lo dispara.

**Skeleton**

- Reproduce el layout real (tamaño y ritmo), no un bloque genérico.
- Pulso suave 1.5 s o estático si reduced motion; no spinners centrados.

**Snackbar / Toast**

- Uno a la vez; aparece sobre la safe area inferior; auto-dismiss ~4 s (errores
  persistentes hasta descartar).
- Contiene el mensaje y opcionalmente una acción ("Deshacer").
- Anuncia con `AccessibilityInfo.announceForAccessibility` (iOS/Android) o live
  region equivalente.
- No lo uses para errores de formulario (esos van al campo).

**TabBar**

- 3–5 tabs máximo; icono + label; estado activo por color de texto/icono + indicador.
- `selection` haptic al cambiar de tab; no en el tap de re-selección.
- Safe area inferior; no flota sobre contenido sin insets.
- Mantiene estado y scroll de cada tab.

**Header**

- Respeta la convención de plataforma; título, back, acciones a la derecha.
- Insets de status bar; no coloques acciones bajo el notch.
- Conteos y títulos largos con truncación elegante; accesibilidad del botón back.

## Estados obligatorios

Todo interactivo: **default, pressed, focus, disabled, loading, error, selected**
(cuando aplique). Todos los datos: **loading, empty, error, no-results, offline,
sin permiso** (según corresponda).

## Bans

- Tarjetas anidadas o plantilla de tarjetas iguales.
- Borde + sombra a la vez; borde lateral de color >1 px.
- Emoji o glifo como icono; iconos de familias mezcladas.
- Spinner en medio del contenido; modal como primera opción.
- Texto que aparece solo como placeholder; labels que desaparecen al escribir.
