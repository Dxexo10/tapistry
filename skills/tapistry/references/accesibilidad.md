# Accesibilidad móvil

Objetivo: **WCAG 2.2 AA** aplicado a pantallas táctiles, con lectores de pantalla,
texto grande, teclado y preferencias del sistema. La accesibilidad no es una capa
final: se diseña con el flujo.

## Mapa WCAG 2.2 relevante en móvil

| Criterio | Qué exige aquí |
| --- | --- |
| 1.4.3 / 1.4.11 Contraste | Texto 4.5:1 (normal) / 3:1 (grande); componentes y bordes de UI 3:1 |
| 1.4.10 Reflow | Sin scroll horizontal con zoom/aumento de texto; contenido se reorganiza |
| 2.1.1 Teclado | Todo operable con teclado externo/Switch Control; foco visible |
| 2.4.11 Foco no oculto (AA, 2022) | El foco no queda tapado por header/sticky/barras |
| 2.5.7 Arrastre (AA, 2022) | Todo gesto de arrastre tiene alternativa (botón/menú) |
| 2.5.8 Tamaño de objetivo (AA, 2022) | Mínimo 24 CSS px; esta skill recomienda 44 pt / 48 dp |
| 3.3.1/3.3.2 Errores | Errores identificados, descritos y asociados al campo |
| 4.1.2 Nombre, rol, valor | Cada control expone rol, label y estado al lector |
| 4.1.3 Mensajes de estado | Cambios (errores, éxito, carga) se anuncian sin mover el foco |

## Tamaño y separación de objetivos

El tamaño y la distancia al objetivo importan (ley de Fitts, ver
[`leyes-ux.md`](leyes-ux.md)).

- Objetivo táctil real ≥ **44 pt iOS** / **48 dp Android**; mínimo absoluto 24 CSS px.
- Iconos visualmente pequeños (20–24) se amplían con `hitSlop` sin agrandar el glifo.
- Separación mínima de 8 entre objetivos; evita botones pegados en barras densas.
- El press feedback puede encoger el visual, pero el área táctil se mantiene estable.
- Botones y filas completos son objetivo, no solo el texto/icono.

## Lector de pantalla (VoiceOver / TalkBack)

- `accessibilityRole`: `button`, `header`, `link`, `switch`, `checkbox`, `tab`,
  `radio`, `image`, `adjustable` según el control real.
- `accessibilityLabel`: nombre claro y corto; si el texto visible ya es claro, no
  lo dupliques con una descripción rara.
- `accessibilityHint`: solo cuando el resultado de la acción no es obvio.
- `accessibilityState`: `disabled`, `selected`, `checked`, `busy`, `expanded`.
- Agrupa información relacionada con `accessible`/`accessibilityLabel` combinada
  en filas (título + subtítulo) si leídos por separado pierden sentido.
- Orden de lectura lógico y sincronizado con el visual; evita elementos decorativos
  en el orden (ocúltalos con `importantForAccessibility="no"` / `accessibilityElementsHidden`).
- Anuncia cambios dinámicos: `AccessibilityInfo.announceForAccessibility(msg)` o el
  equivalente, y `liveRegion` en Android cuando aplique.
- Sheet/modal: `accessibilityViewIsModal` (iOS) y foco al primer control; al cerrar,
  devuelve el foco al disparador.
- Prueba real con VoiceOver (girar = enfocar elemento, deslizar = siguiente/anterior)
  y TalkBack (explorar por toque); no solo confíes en props.

## Texto grande y Dynamic Type

- Permite el escalado del sistema (`allowFontScaling`); evita `maxFontSizeMultiplier`
  agresivo salvo en etiquetas gráficas decorativas.
- Prueba con el tamaño máximo del sistema y con "texto más grande" de accesibilidad.
- Sin alturas fijas que corten texto: usa min-height y flexWrap en filas/botones.
- Truncación solo con alternativa (detalle, expandir); no cortes sin aviso.
- Cifras con `tabular-nums`; evita columnas estrechas que se rompan con el escalado.
- Reflow a 320 CSS px equivalente: una columna, sin scroll horizontal.

## Color y estado

- Nunca comuniques estado solo con color: añade icono, texto o forma.
- Contraste medido con script por pareja de roles en cada tema (texto, UI, foco,
  bordes, placeholder); los estados que aplican opacidad (pressed/disabled) se
  verifican en render. No estimes a ojo.
- Texto sobre imágenes: usa overlay/scrim suficiente o evita texto sobre foto.
- Borde de campo, icono y foco deben tener ≥3:1 contra su fondo.
- Placeholder no es label; el label visible debe cumplir contraste.

## Movimiento reducido

- Detecta `useReducedMotion()` o `AccessibilityInfo.isReduceMotionEnabled`, con
  suscripción a cambios.
- Desactiva scale, parallax, stagger y transiciones decorativas; usa fade de 120 ms
  o estado instantáneo.
- No elimines el cambio visual de estado ni el haptic (canal distinto).
- Evita autoplay de video/carrusel con movimiento sin control de pausa.

## Formularios accesibles

- Label visible + asociado (`accessibilityLabel`); no solo placeholder.
- Tipo de teclado y autofill (`textContentType` iOS, `autoComplete` Android).
- Error asociado al campo y anunciado; no solo borde rojo.
- Botón submit con label que indica la acción ("Guardar cambios", no "OK").
- Protección de cambios sin guardar con diálogo accesible.

## Acciones accesibles y foco programático

- `accessibilityActions`/`onAccessibilityAction` para gestos complejos (swipe
  cards, reordenar, acciones de fila): expón alternativas ("Conservar", "Descartar",
  "Subir", "Eliminar") que el lector pueda invocar sin gesto fino.
- `accessibilityRole`/`aria-*` modernos (`aria-label`, `aria-selected`,
  `aria-busy`, `aria-live` si la versión de RN los soporta): unifica con las props
  `accessibility*` del proyecto sin duplicar nombres.
- Movimiento de foco programático: al abrir overlay, ir al primer control/título;
  al cerrar, devolver al disparador; tras un submit fallido, foco al primer error o
  al resumen. Usa refs/`focusable` y anuncia el motivo.
- `accessibilityLanguage`/locale si el texto mezcla idiomas; evita que el lector
  pronuncie mal códigos/fechas.
- Live regions / `announceForAccessibility` con cola: no anuncies cada tecla ni
  mensajes duplicados; un anuncio por cambio relevante (carga completada, error,
  "Deshecho").
- `accessibilityHint` solo cuando el resultado no es obvio; no lo uses para
  repetir el label.

## Preferencias del sistema y controles

- Respeta **Bold Text**, **Increase Contrast**, **Reduce Transparency** y
  **Reduce Motion** (iOS) y los ajustes equivalentes de Android: no asumas colores
  o transparencias fijas; comprueba el aspecto con estas opciones activas.
- **Switch Control / Voice Control / teclado externo:** todo operable sin gestos
  finos, con foco visible, orden lógico y `Enter`/`Escape`; los arrastres tienen
  alternativa accionable.
- Texto grande con `allowFontScaling` en todos los textos de UI; imágenes con
  texto alternativo y gráficos con descripción/tabla alternativa.
- No uses `maxFontSizeMultiplier` para esconder problemas de layout.

## Media, gráficos y datos

- Imágenes informativas con `accessibilityLabel`/alt descriptivo (no el nombre de
  archivo); decorativas ocultas al lector (`accessibilityElementsHidden`/
  `importantForAccessibility="no"`).
- Gráficos: título, resumen textual de la tendencia y tabla/lista equivalente
  accesible; no dependas solo del color (usa patrones/etiquetas).
- Videos/audio: controles accesibles, subtítulos/captions si hay voz, pausa al
  salir y sin autoplay con sonido.
- Mapas: marcadores accesibles con label y alternativa en lista; evita mapas como
  única representación de una dirección.

## Herramientas y revisión

- **Accessibility Inspector** (iOS) y **Accessibility Scanner**/TalkBack (Android):
  audita roles, labels, contraste y targets; corrige los avisos reales.
- **React Native DevTools / inspector** para verificar árbol y props de
  accesibilidad; tests RNTL con asserts de rol/label/estado.
- Revisión manual por release: recorrido completo con VoiceOver y TalkBack,
  texto grande, reduced motion y teclado externo/Switch Control.
- Documenta en el proyecto las limitaciones de accesibilidad conocidas (p. ej.
  mapas/WebView) y su alternativa.

## Teclado y controles externos

- Con teclado externo/Switch Control: foco visible, orden lógico, `Enter` activa,
  `Escape` cierra sheets/diálogos.
- Evita trampas de foco; al cerrar un overlay devuelve el foco al origen.
- Touch targets y textos funcionan también con Switch Control (sin gestos finos).

## Haptics y lectores

- El haptic es un refuerzo, nunca el único o principal indicio de una acción.
- Un lector de pantalla + haptic simultáneos deben coincidir en significado.

## Checklist manual

- [ ] Todo control tiene rol, label y estado en VoiceOver/TalkBack.
- [ ] Orden de lectura coincide con el visual; decorativos ocultos.
- [ ] Objetivos ≥44/48 con separación ≥8; `hitSlop` en iconos.
- [ ] Texto al tamaño máximo sin cortes ni solapes.
- [ ] Contraste medido por roles en todos los temas; estados con opacidad verificados en render.
- [ ] Errores de formulario anunciados y recuperables.
- [ ] Foco visible con teclado; Escape cierra overlays; foco devuelto al cerrar.
- [ ] Arrastres con alternativa; estado nunca solo por color.
- [ ] Reduced motion respetado; estado aún comprensible.
- [ ] Gestos complejos con `accessibilityActions`; foco programático en overlays y
      errores; live regions sin ruido.
- [ ] Bold Text / Increase Contrast / Reduce Transparency / Switch Control probados.
- [ ] Media con alt; gráficos con resumen y tabla alternativa.
- [ ] Revisado con Accessibility Inspector/Scanner y lector en dispositivo.
