# Tapistry — Performance cheatsheet

Referencia rápida de rendimiento móvil para que el feedback táctil se sienta
inmediato. Detalle en
[`skills/tapistry/references/rendimiento.md`](skills/tapistry/references/rendimiento.md).

## Presupuestos

| Métrica | Objetivo |
| --- | --- |
| Frame (60 Hz) | 16,6 ms |
| Frame (120 Hz) | 8,3 ms |
| Respuesta al primer contacto | < 50 ms, en hilo UI |
| Cambio de estado visual | 150–250 ms |
| Arranque en frío (TTI) | < 2 s en dispositivo medio |
| Jank en scroll | 0 frames perdidos en lista típica |
| Chunk / ruta | Carga diferida; sin imports pesados en el arranque |

## Animación y gestos

- Anima con **Reanimated worklets** en el hilo UI; Gesture Handler para gestos.
- Solo `transform` y `opacity`; nunca `width`, `height`, `top`, `left`.
- No `setState` por frame; usa `useSharedValue`.
- Layout animations solo en cambios pequeños y puntuales.
- No animes elementos con sombra pesada; evita blur en movimiento.

## Listas

- `FlashList` (o `SectionList` con ventana) para listas largas; nunca `ScrollView`.
- `keyExtractor` estable; `estimatedItemSize` real; `memo` en filas; evitar
  closures inline en `renderItem`.
- Paginación/infinite con umbral; no cargues todo antes de mostrar.
- Separa el encabezado de la lista del componente que se re-renderiza.

## Imágenes

- `expo-image` con `cachePolicy`, tamaño exacto (no originales enormes),
  placeholder `blurhash`; precarga lo visible siguiente.
- Redimensiona en build/CDN; evita PNG grandes; usa WebP/AVIF si aplica.

## Arranque y navegación

- Rutas y features con carga diferida; difiere analítica y SDKs no críticos.
- `freezeOnBlur` en pantallas inactivas (react-native-screens).
- Hermes activo; arquitectura nueva (Fabric/TurboModules) si el proyecto lo permite.
- Lazy load de pantallas pesadas; no ejecutes trabajo pesado en render.

## Memoria y red

- Limpia listeners, intervalos, suscripciones y `AbortController`.
- Caché de queries con `staleTime`/`gcTime`; evita refetch en cada foco.
- Precarga de datos al acercarse a la pantalla; no bloquees la transición.

## Medir (no adivines)

- React Native DevTools Profiler; Android Studio Profiler; Xcode Instruments.
- Métricas de FlashList y FPS reales en dispositivo medio/bajo.
- Repite la medición antes y después; documenta el número, no la sensación.

## Checklist

- [ ] Scroll a 60/120 fps en dispositivo real (no solo emulador).
- [ ] Press feedback responde aunque el JS thread esté ocupado.
- [ ] Listas largas virtualizadas y estables.
- [ ] Imágenes dimensionadas y en caché.
- [ ] Arranque medido; sin SDKs pesados en el camino crítico.
- [ ] Memoria estable tras navegar atrás/adelante repetidas veces.
