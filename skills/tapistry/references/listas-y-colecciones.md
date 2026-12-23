# Listas y colecciones

La lista es la pantalla más común de una app móvil. Debe scrollear a 60/120 fps,
mantener su posición, permitir acciones sin gestos ocultos y decir siempre qué
está pasando. La base de rendimiento está en [`rendimiento.md`](rendimiento.md).

## Lista base

- `FlashList` (recomendado) o `FlatList`/`SectionList` si el proyecto ya los usa;
  **nunca** `ScrollView` para colecciones largas.
- `keyExtractor` estable con id real; `estimatedItemSize` realista; `getItemType`
  si hay variantes de fila; `renderItem` memoizado y sin closures nuevas por render.
- Fila ≥56 pt con `ListItem` (`componentes.md`); filete sangrado; leading/trailing
  opcionales; título truncado con alternativa accesible.
- Estado: `loading` → skeleton con la forma de las filas; `empty` (sin datos) y
  `no-results` (sin resultados tras filtro) son estados distintos con acciones
  distintas; `error` con reintento; `offline` con banner discreto; refresco en
  segundo plano sin bloquear la lista.
- `RefreshControl` nativo (`refreshControl`/`onRefresh`) con spinner del sistema;
  no inventes un pull-to-refresh casero.
- Paginación con cursor (`useInfiniteQuery` o equivalente) y umbral de scroll;
  muestra loader de pie y error en la página, no borres lo ya cargado.
- Restaura la posición de scroll al volver del detalle y entre tabs; no la pierdas
  al refrescar o al cambiar filtros sin intención.

## Secciones y cabeceras

- `SectionList`/`FlashList` con cabeceras fijas (sticky) si el dominio lo pide;
  cabecera fuera del `renderItem` que re-renderiza.
- Índice alfabético/jump list solo cuando la lista es larga y el orden es claro;
  alternativa con búsqueda.
- Cabeceras de sección accesibles (`accessibilityRole="header"`), no decorativas.

## Acciones por fila y swipe

- Swipe actions solo para acciones secundarias (pin/archivar/eliminar); la acción
  principal vive en la fila o detalle.
- Umbral ~1/3 del ancho o velocidad; haptic `Light` al abrir y el de la acción al
  confirmar (destructiva con confirmación/`Deshacer`).
- Botón/acción de swipe con alternativa accesible (menú, botón en detalle o
  `accessibilityActions`); nunca gestos como único control.
- No apiles swipe + long-press + tap con significados ambiguos; documenta la
  jerarquía en el componente.
- Acción destructiva: confirmación o snackbar con "Deshacer"; no borres al primer
  gesto sin recuperación.

## Reordenar y selección múltiple

- Reordenar con drag & drop: handle visible, `Light` al elevar y `Medium` al
  soltar, animación contenida; alternativa accesible (subir/bajar en menú).
- No combines reorder con swipe actions en la misma fila salvo diseño probado.
- **Selección múltiple:** modo edición explícito o long-press con feedback claro;
  checkbox/indicador de selección con `accessibilityState.selected`, barra de
  acciones con conteo ("3 seleccionados"), cancelar y "Seleccionar todo".
- Al salir del modo selección, limpia selección y no apliques acciones ocultas.
- La barra de acciones masivas respeta la safe area y no tapa el snackbar; ver
  [`overlays.md`](overlays.md).

## Búsqueda, filtros y orden

- Buscador con foco, botón limpiar, cancelar y debounce; `keyboardDismissMode`.
- Filtros activos visibles como chips removibles con `X` accesible (44/48); botón
  "Limpiar filtros" y estado vacío con acción.
- Estado vacío de búsqueda: explica qué buscar o cómo limpiar, no "Sin resultados"
  desnudo.
- Conserva búsqueda/filtros al volver del detalle o cambiar de tab si el usuario
  lo espera; si se resetean, dilo.
- Orden por defecto claro (fecha, nombre) y control de orden accesible; no
  dependas de iconos sin label.

## Pruebas y checklist

- [ ] Lista virtualizada, `keyExtractor` estable, filas memoizadas.
- [ ] Skeleton con forma real, vacío/no-results/error/offline distintos y con acción.
- [ ] Pull-to-refresh nativo, paginación con cursor y sin perder lo cargado.
- [ ] Swipe actions con umbral, alternativa accesible y undo/confirmación.
- [ ] Reordenar y multiselección con estados accesibles y barra de acciones.
- [ ] Búsqueda con debounce, filtros removibles y estado sin resultados útil.
- [ ] Posición de scroll restaurada al volver; probado con lista larga y scroll
      rápido en dispositivo real.
- [ ] Acciones de fila expuestos con `accessibilityActions` cuando el gesto es
      complejo.
