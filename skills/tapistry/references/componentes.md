# Componentes y primitivas

Inventario mínimo y reglas. Los nombres son de referencia; adáptalos al proyecto
y reutiliza lo que ya exista. Para reducir opciones, destacar un solo foco o
agrupar controles, ver [`leyes-ux.md`](leyes-ux.md); para modelar variantes,
propiedades e instancias en la herramienta de diseño, ver
[`diseno-figma-y-handoff.md`](diseno-figma-y-handoff.md). Los patrones de interacción (Tab Bar, Bottom sheet,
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
| `Avatar` | Iniciales o imagen; mismo tamaño en lista y detalle |
| `FeatureCard` | Icono/imagen + título + texto + acción; reutiliza Button link |
| `Progress` | Determinado si se conoce el avance; indeterminado si no |
| `FAB` | Acción primaria única; reglas en [`patrones-interaccion.md`](patrones-interaccion.md) |
| `TextField` / `TextArea` | Label visible, error, ayuda, estados |
| `SearchBar` | Foco, limpiar, cancelar y debounce |
| `DatePicker` / `TimePicker` | Nativo o sheet coherente; nunca texto libre sin formato |
| `Select` / `Picker` | Sheet nativo o lista con búsqueda |
| `Switch` / `Checkbox` / `Radio` | Estado + label + haptic de toggle; fila completa táctil |
| `SegmentedControl` / `Chip` | Selección con `selection` haptic; wrap si son muchos |
| `Accordion` | Colapsado/expandido, flecha que rota, contenido que empuja |
| `InlineAlert` | Aviso en contexto: info/success/warning/error con icono + texto |
| `ListItem` | 56 pt mínimo, leading/trailing, filete |
| `EmptyState` | Qué está vacío + por qué + acción concreta |
| `ErrorState` | Qué falló + reintentar; sin datos falsos |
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
- El checkbox de fila es un objetivo completo: padding horizontal/vertical de la
  fila (min 44/48), no solo el cuadradito. El estado seleccionado se distingue por
  relleno + icono/indicador, no solo por color.
- Cambio de estado inmediato + haptic `light` (no `selection` si es toggle).
- `accessibilityRole="switch"` / `"checkbox"` y `accessibilityState={{ checked }}`.
- No uses switch para acciones que requieren confirmación o guardado posterior sin
  indicarlo (guarda al instante o muestra estado "guardando").

**Accordion**

- Cabecera = objetivo táctil completo con título; `accessibilityRole="button"` (o
  `header` + control) y `accessibilityState={{ expanded }}`; alterna al tocar.
- Estado visual: flecha/indicador gira o cambia de forma sin mover sus dimensiones
  ni el layout; contenido oculto no recibe foco ni es leído (`display`/`height`
  animado o montaje controlado).
- Expandir empuja el contenido siguiente; no uses overlays ni cambies el ancho.
- Un solo abierto si el dominio lo pide (acordeón) o varios independientes; no
  mezcles ambos comportamientos sin decirlo.
- Animación contenida (150–250 ms, `transform`/`clip`/altura según plataforma);
  reduced motion → cambio instantáneo o fade 120 ms. Sin rebotes.
- Contenido puede ser texto/rótulos; si es largo, scroll interno solo si el
  contenedor lo delimita. Nunca anides acordeones sin necesidad.

**InlineAlert**

- Aviso dentro del flujo (no flotante): icono + texto + acción opcional; variantes
  `info`, `success`, `warning`, `error` con rol semántico (no solo color) y una
  `accessibilityRole="alert"` cuando aparece dinámicamente.
- Tono y texto deben coincidir: un icono de error con mensaje optimista es un error
  de contenido. Mantén altura mínima para que el icono opcional no mueva el layout.
- Padding y radio del sistema; texto con contraste AA sobre la superficie de la
  variante (mide el par en claro/oscuro). No uses un snackbar para un aviso
  persistente que debe quedarse en pantalla.
- No apiles varios `InlineAlert` seguidos: agrupa o resume; en errores de
  formulario, además del alert usa el error del campo correspondiente.

**FeatureCard**

- Icono/ilustración opcional + título + texto breve + acción (a menudo `Button`
  link o chevron); un solo foco primario por tarjeta.
- Reutiliza el Button del sistema para la acción (no un botón ad-hoc); el bloque
  completo puede ser táctil solo si toda la tarjeta navega; si hay acción dentro,
  evita tap anidado ambiguo.
- Usa superficie/borde del sistema, sin sombras decorativas ni tarjetas anidadas;
  texto que no quepa se trunca con alternativa o se expande en detalle.
- `accessibilityLabel`/rol coherente si toda la tarjeta es un botón; título como
  header si aplica.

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

**Text**

- Escala tipográfica fija de `tokens.md`; un componente `Text` con variantes
  (`display`, `title`, `headline`, `body`, `bodySm`, `label`, `caption`) y tono
  (`ink`, `inkSecondary`, `danger`).
- Cifras con `tabular-nums`; `allowFontScaling` activo; sin alturas fijas que
  corten texto grande.
- No uses `Text` decorativo sin intención: el énfasis máximo es 3 niveles por
  pantalla.

**EmptyState / ErrorState**

- `EmptyState`: qué está vacío, por qué/para qué sirve y una acción concreta; no
  "Sin datos" desnudo. Distingue "sin datos" de "sin resultados" (con limpiar
  filtros/búsqueda).
- `ErrorState`: qué falló y cómo recuperar + botón "Reintentar"; conserva lo que el
  usuario ya había escrito/cargado; nunca rellenes con datos falsos.
- Ilustración/icono opcional y sobrio; no compitas con la acción; el estado debe
  ser accesible con `accessibilityRole="text"`/header y anunciarse si es dinámico.
- Skeleton durante la carga inicial; el estado vacío no es un spinner eterno.

**SearchBar**

- Foco por tap con teclado correcto (`inputMode="search"`, `returnKeyType="search"`);
  icono de lupa decorativo y botón limpiar con label.
- Debounce (250–350 ms) y cancelación de peticiones obsoletas; no busques cada tecla.
- "Cancelar" cuando hay foco/consulta; limpiar y devolver foco con coherencia.
- `keyboardDismissMode` y `keyboardShouldPersistTaps="handled"` en la lista de
  resultados; estado de búsqueda en curso y sin resultados accionable.

**DatePicker / TimePicker**

- Preferencia por picker nativo (iOS wheel/calendario, Android date/time) o sheet
  consistente con el sistema; no campo de texto libre sin formato.
- Muestra el formato local y zona horaria cuando importe; valida fecha mínima/máxima
  y rango.
- Cambio con haptic `selection`/`light` y estado accesible; no cierres sin confirmar
  si el flujo lo requiere ("Aplicar"/"Listo").
- En formularios, permite borrar/limpiar si el campo es opcional y sé claro con
  "Hoy"/"Ahora".

**Avatar / Progress**

- `Avatar`: iniciales o imagen con fallback; mismo tamaño en lista/detalle; alt
  descriptivo si es info, decorativo si es adorno.
- `Progress`: determinado solo si se conoce el avance; indeterminado con label
  accesible ("Cargando datos"); no uses spinner centrado sin texto si bloquea la
  pantalla.
- No infles barras de progreso falsas ni animaciones de carga decorativas.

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
