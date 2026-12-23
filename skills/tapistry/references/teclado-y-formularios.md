# Teclado y entrada móvil

El teclado es la mitad de cualquier formulario móvil. Si tapa el campo, cambia de
tamaño a medias, pierde el foco o no tiene la tecla correcta, la tarea se vuelve
fricción. Esta referencia cubre el comportamiento del teclado; las reglas de
formulario están en [`formularios.md`](formularios.md).

## Matriz por plataforma

| Aspecto | iOS | Android |
| --- | --- | --- |
| Ajuste | `KeyboardAvoidingView` `behavior="padding"` + `keyboardVerticalOffset` del header | Ajuste nativo (`adjustResize`) + edge-to-edge considerado |
| Scroll con teclado | `automaticallyAdjustKeyboardInsets` (ScrollView) | Comprueba `windowSoftInputMode`; evita doble padding |
| Descartar al scrollear | `keyboardDismissMode="interactive"` | `keyboardDismissMode="on-drag"` |
| Tecla return | `returnKeyType` `next`→`done`; `blurOnSubmit` | Igual; encadena foco con `onSubmitEditing` |
| Barra sobre teclado | `InputAccessoryView` / toolbar | Toolbar del proyecto o barra fija propia |
| Teclado de números | `keyboardType="decimal-pad"` + `inputMode="decimal"` | `inputMode="decimal"` (evita teclado latino si no hay) |
| Teclado externo | Cmd+Enter, Tab, Escape | Tab, Enter, Escape |
| Hardware/gestos | Safe area + keyboard; no fijes altura | Edge-to-edge: consume insets de teclado |

- Usa `inputMode` para el tipo semántico (`text`, `email`, `numeric`, `decimal`,
  `tel`, `url`, `search`) y `keyboardType` para la variante visual cuando aplique.
- `react-native-keyboard-controller` (si el proyecto lo admite) da
  `KeyboardAwareScrollView` y transiciones fiables en ambas plataformas; detecta
  qué usa el repo antes de añadirlo.
- En Android, comprueba el comportamiento con la barra de gestos y con 3 botones:
  el campo activo nunca debe quedar debajo de la barra ni de la barra de
  sugerencias.

## Campo activo y scroll

- El campo enfocado debe quedar **visible** al abrir el teclado: haz scroll al
  campo (con contexto de su label y su error si existe), no solo al input.
- Reserva espacio para el mensaje de error; no cambies la altura del campo al
  mostrarlo.
- `ScrollView`/lista con `keyboardShouldPersistTaps="handled"` para que el primer
  tap cierre el teclado y el segundo active el control, sin tragarse el tap.
- No bloques el scroll mientras el teclado está abierto; permite desplazarse.
- Dismiss: al arrastrar el scroll, al pulsar fuera (si no molesta) y con un botón
  "Listo" en teclados numéricos sin return.
- Evita `Keyboard.dismiss()` en `onChangeText` o en cada tap: molesta y compite con
  el gesto del usuario.

## Foco y cadena de campos

- Orden de foco = orden visual; no saltes entre campos ni a elementos ocultos.
- Campos consecutivos encadenados: `returnKeyType="next"` y en `onSubmitEditing`
  enfoca el siguiente con `ref`; el último usa `"done"` y valida o cierra.
- Si un campo es obligatorio y está vacío, no avances con `next` sin mostrar su
  error; el foco se queda en el inválido.
- No des foco automático al primer campo solo por abrir la pantalla si el usuario
  puede estar leyendo; si el flujo es de captura inmediata (búsqueda, OTP), enfoca
  con intención.
- Teclado externo: Tab/Shift+Tab, Enter activa, Escape cierra overlays; el foco
  visible usa el anillo de `focus` con ≥3:1.

## Teclado en overlays

- **Sheet con formulario:** el sheet sube con el teclado y respeta `safe area`
  inferior; evita `KeyboardAvoidingView` dentro de otro `KeyboardAvoidingView`
  (doble padding). Ajusta detents o haz el contenido scrollable.
- **Dialog de confirmación:** sin inputs; si necesita uno, usa sheet/pantalla, no
  un dialog que quede tapado.
- **Buscador:** teclado abierto al entrar si es el foco de la pantalla; cancelar
  debe limpiar/cerrar y devolver foco con sensatez.
- **Barra de acción fija** (p. ej. "Guardar"): pégala al teclado con padding, no
  dejes que flote tapada; verifica también con texto grande.
- No anides scrolls innecesarios; si el contenido del sheet es corto, deja que el
  sheet crezca.

## Accesibilidad y pruebas

- El label visible se mantiene; no uses placeholder como único label.
- Errores de campo anunciados al lector además del color; `aria-describedby` o
  `accessibilityHint`/`AccessibilityInfo.announceForAccessibility` según plataforma.
- Prueba en dispositivo real: iOS con teclado de emoji/autocorrección y Android con
  teclado multilenguaje; con texto grande, una mano y teclado externo.
- Prueba abrir/cerrar teclado varias veces y rotar/orientar si se soporta; el layout
  no debe "saltar" ni perder el valor escrito.
- Comprueba que el botón primario sigue alcanzable con el teclado abierto y que el
  último campo puede verse y editarse.

## Qué evitar

- Fijar alturas de pantalla/lista que se rompan con el teclado.
- Ocultar el teclado con `Keyboard.dismiss()` al primer error sin mostrar el campo.
- `autoFocus` indiscriminado en cada pantalla y en cada re-render.
- Campos con `keyboardType` incorrecto (email con teclado numérico, teléfono con
  texto) o mayúsculas automáticas en códigos/URLs.
- Ignorar edge-to-edge en Android y dejar el botón debajo de la barra.
- Usar el teclado nativo como única pre-explicación de un permiso o de un campo
  sensible.

## Checklist

- [ ] Campo enfocado visible con teclado abierto (iOS y Android).
- [ ] `inputMode`/`keyboardType`/`returnKeyType` correctos por campo.
- [ ] Cadena de foco con `next`/`done`; foco no se pierde al validar.
- [ ] Scroll y dismiss fluidos; `keyboardShouldPersistTaps="handled"`.
- [ ] Sheet/formulario en overlay sin doble padding ni botón tapado.
- [ ] Edge-to-edge Android y safe areas resueltos con teclado.
- [ ] Probado con texto grande, teclado externo y una mano.
