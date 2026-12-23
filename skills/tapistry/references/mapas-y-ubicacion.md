# Mapas y ubicación

Un mapa en móvil es una superficie táctica y pesada: consume batería, red y
atención. Úsalo solo cuando la geografía cambia la decisión (encontrar un lugar,
ver una ruta, agrupar por zona); si solo muestra una dirección, un texto con
"Copiar" es mejor.

## Cuándo usar mapa

- **Sí:** ubicar sitios cercanos, orientación de ruta, selección de punto en mapa,
  agrupación geográfica, seguimiento en vivo si el dominio lo exige.
- **No:** mostrar una única dirección, un listado que se entiende en lista, un
  dashboard decorativo o un mapa que ocupa media pantalla sin acción.
- Fallback siempre: lista de direcciones y "Abrir en Maps" nativo para abrir la ruta
  en la app de mapas del sistema.
- El mapa es un componente más: estados `loading`, `empty`, `error`, `sin permiso`,
  `offline` y reintento (`patrones-de-pantalla.md`).

## Ubicación y permisos

- Pide ubicación **en contexto** (al abrir "Cerca de mí" o "Usar mi ubicación") y
  con pre-explicación; ver `permisos-y-capacidades.md` y
  `notificaciones-y-permisos.md`.
- Usa **ubicación aproximada** si basta (barrio/ciudad); precisa solo cuando la
  tarea lo requiere y explícalo.
- `cuando se usa` primero; `siempre` solo si una feature en background lo exige,
  con explicación reforzada, auditoría de tienda y política de privacidad.
- Denegado/bloqueado: fallback manual (elegir en lista, buscar por CP/ciudad,
  arrastrar el pin), explicación y enlace a Ajustes. No bloquees la pantalla.
- Revalida permisos al volver a `active`; el usuario puede cambiarlos en Ajustes.
- Ubicación en background: usa las APIs permitidas, muestra indicador de sistema,
  define intervalo/distancia con criterio de batería y documenta la política.
- No envíes coordenadas precisas a analytics/terceros sin consentimiento; minimiza y
  redondea si el producto no necesita precisión.

## Mapa: interacción y layout

- **Centro y zoom:** al abrir, encuadra el contenido (no una escala arbitraria);
  con una sola dirección, marcador centrado y zoom útil; con lista, encuadra los
  puntos y añade "recentrar a mi ubicación" accesible.
- **Marcadores:** icono claro, tamaño táctil 44/48 efectivo (aumenta el hit area);
  clusters con conteo y color/etiqueta si superan ~30–50; el marcador seleccionado
  se distingue por forma/tono además de color.
- **Callout/bottom sheet:** el detalle del marcador va en sheet (no burbuja que
  tapa el mapa); una acción principal clara ("Cómo llegar", "Ver detalle").
- **Controles:** mi ubicación, zoom/reset y capas solo si aportan; botones accesibles
  ≥44 pt, sin tapar el contenido ni la safe area; el mapa respeta insets/notch.
- **Estilo:** mapas con tema claro/oscuro coherente con tokens (si el proveedor lo
  permite) y el acento solo en marcador/acción; evita saturación y POIs ruidosos si
  no son relevantes. Personalización mínima y funcional.
- **Atribución/legal:** respeta términos del proveedor y muestra atribución donde
  corresponda; no recortes logos obligatorios.
- **Offline:** si la app lo promete, descarga/almacena con límites y explica qué
  zona está disponible; sin conexión, permite usar lista/última ubicación conocida.
- **Rendimiento:** mapa y marcadores puede ser lo más caro de la pantalla; usa
  clusters, añade marcadores al final, evita re-render completo al panear, libera
  mapa/observadores al desmontar y mide memoria/batería.

## Accesibilidad

- El mapa **no es** la única representación: lista equivalente de lugares/direcciones
  con etiquetas y orden lógico; botón "Ver como lista".
- Marcadores con label accesible (nombre + categoría) y acción; al seleccionar,
  anuncia el resultado/sheet.
- Contraste de marcadores/etiquetas y botones; no depender solo del color.
- RTL: controles y textos localizados; la orientación del mapa no se invierte,
  pero la UI sí.
- Texto grande: los callouts/botones no deben cortar; evita labels sobre el mapa
  que no escalen.
- Prueba con VoiceOver/TalkBack: recorrido de lista, selección de marcador, detalle
  y "cómo llegar".

## Privacidad y seguridad

- Minimiza permisos y datos; no abras mapas a URLs/externas no confiables sin
  validar (ver `seguridad-privacidad.md`).
- Si muestras la posición del usuario junto a otros usuarios, sé explícito y
  permite desactivarlo; cuida capturas/notificaciones con ubicación.
- Enlaces "abrir en Maps" desde datos del servidor: valida esquema/host y muestra
  confirmación si sale del dominio conocido.
- No compartas la ubicación exacta en logs, crashes ni analytics; usa eventos
  agregados.

## Pruebas y checklist

- [ ] Mapa solo si aporta; fallback en lista + abrir en app de mapas.
- [ ] Permiso en contexto, aproximado si basta, denegado/bloqueado con fallback y
      Ajustes; background solo si se exige y explicado.
- [ ] Centro/zoom útiles, clusters y marcador seleccionado distinguible sin color.
- [ ] Controles accesibles ≥44 pt, respetan insets, sheet para detalle.
- [ ] Tema claro/oscuro, proveedor con estilo coherente, atribución respetada.
- [ ] Estados loading/empty/error/sin permiso/offline probados.
- [ ] Lista alternativa accesible y anuncios de selección.
- [ ] Rendimiento/batería medidos; mapa liberado al salir; sin coordenadas en logs.
