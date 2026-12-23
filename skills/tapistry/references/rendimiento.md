# Rendimiento móvil

El rendimiento es parte del tacto: si la app tartamudea, el botón se siente muerto.
Presupuesta, mide y corrige en dispositivo real (de gama media/baja si es posible).

## Presupuestos

| Métrica | Objetivo |
| --- | --- |
| Frame a 60 Hz | 16,6 ms |
| Frame a 120 Hz | 8,3 ms |
| Press feedback | <50 ms, en hilo UI, independiente del JS thread |
| Cambio de estado | 150–250 ms |
| Transición de pantalla | 250–300 ms |
| Arranque en frío (TTI) | <2 s en dispositivo medio |
| Chunk/ruta | Carga diferida; nada pesado en el arranque |

## Animación y gestos

- Usa **Reanimated worklets** en el hilo UI; **Gesture Handler** para gestos.
- Solo `transform` y `opacity`; evita animar `width`, `height`, `top`, `left`,
  `margin`, sombras o blur.
- No uses `setState` por frame ni animaciones con `Animated` en JS thread (salvo
  librería del proyecto que ya lo haga bien).
- Layout animations (`LayoutAnimation`/`FadeIn`) solo para cambios puntuales; no
  dentro de listas largas.
- El press feedback debe seguir respondiendo aunque el JS thread esté ocupado: usa
  shared values + worklets.
- Difiere trabajo pesado fuera del render y de la transición (p. ej. `InteractionManager`).

## Listas

- `FlashList` (o `SectionList` con ventana) para listas largas; **nunca** `ScrollView`.
- `keyExtractor` estable; `estimatedItemSize` realista; `getItemType` si hay
  variantes; filas `memo`izadas; evita closures/funciones inline en `renderItem`.
- Paginación/infinite con umbral; no cargues cientos de filas de golpe.
- Cabecera fija fuera del componente que se re-renderiza; separa estado de filtros
  del estado de la lista cuando haga falta.
- `removeClippedSubviews`/windowing según la librería; `refreshControl` nativo.
- Imágenes pequeñas en filas y correctamente dimensionadas; nunca originales.

## Imágenes y media

- `expo-image` con `cachePolicy`/`recyclingKey`, tamaño exacto servido, placeholder
  `blurhash` o miniatura; precarga lo visible siguiente.
- Redimensiona en CDN/build; usa WebP/AVIF si aplica; evita PNG grandes.
- Reproduce videos con póster, sin autoplay con sonido; libera al salir de pantalla.

## Arranque y navegación

- Hermes activo; arquitectura nueva (Fabric/TurboModules) si el proyecto lo permite.
- Rutas y features con carga diferida; difiere analítica, SDKs y trabajo no crítico.
- `freezeOnBlur` (react-native-screens) en pantallas inactivas; evita re-render de
  tabs ocultas.
- Reduce bundle: evita importar librerías completas; verifica el tamaño del bundle
  con el analizador del proyecto.
- Mantén el splash hasta tener listo el primer frame útil; no pantallas en blanco.

## Memoria y red

- Limpia listeners, timers, suscripciones, animaciones y `AbortController`.
- Queries con `staleTime`/`gcTime`; evita refetch en cada foco sin razón.
- Precarga de datos al acercarse a la pantalla o tras la transición, no durante.
- Caché de imágenes y respuestas; reintentos con backoff; no bucles de refetch.

## Build y release

- **Tamaño del bundle/app:** revisa el analyzer del proyecto; evita importar
  librerías completas, usa imports específicos, tree shaking y assets
  redimensionados. Hermes bytecode en release (sin JIT).
- **Inline requires/lazy modules:** evalúa `inlineRequires`/lazy imports si el
  proyecto los soporta; las rutas ya cargan diferidas.
- **EAS Update/OTA:** define política (solo JS/recursos compatibles, versionado,
  canal/rama), prueba antes de publicar y no envíes parches que rompan el binario
  nativo; documenta cómo revertir. El binario nativo y el update deben coincidir.
- **Perfiler en release:** mide con build de release en dispositivo, no en dev;
  compara arranque, memoria y frames antes/después de cada cambio importante.
- **Fugas de memoria:** listeners, timers, WebViews, mapas, cámara, reproductores y
  animaciones deben liberar al desmontar; prueba navegación repetida y background.
- **FlashList v2 / listas:** en versiones nuevas, revisa `estimatedItemSize`,
  `getItemType` y `memo`; mide con el profiler de la lista y no asumas que la
  virtualización resuelve todo.
- **React Compiler / New Architecture:** si el proyecto los usa, valida que los
  worklets y componentes compartidos funcionen; evita memoización manual que
  compita con el compiler. Si no, `React.memo`/selectores siguen siendo válidos.
- **Benchmarks en CI (opcional):** presupuesto de tamaño de bundle y tiempo de
  arranque; falla el check si se supera de forma clara, no comparaciones ruidosas.
- **Presupuesto de arranque:** TTI <2 s en dispositivo medio; registra métricas
  (flash/useful frame) y revísalas tras añadir SDKs.

## Medir (no adivines)

- React Native DevTools Profiler / React DevTools.
- Android Studio Profiler (CPU, memoria, frames) y Xcode Instruments (Time Profiler,
  Core Animation, Allocations).
- Métricas de FlashList y FPS reales en dispositivo.
- Mide antes/después y documenta el número; no confíes en la sensación en emulador.

## Anti-patrones

- Animar layout completo o sombras en scroll.
- Listas no virtualizadas o filas sin memoizar.
- Imágenes originales sin redimensionar; PNG enormes.
- `useEffect` con dependencias que disparan refetch en bucle.
- SDKs pesados inicializados en el arranque.
- Esperar al `onPress` para dar feedback (pérdida de sensación).

## Checklist

- [ ] Scroll a 60/120 fps en dispositivo real.
- [ ] Press feedback responde con el JS thread ocupado.
- [ ] Listas largas virtualizadas y estables.
- [ ] Imágenes dimensionadas y en caché.
- [ ] Arranque medido; sin SDKs pesados en el camino crítico.
- [ ] Memoria estable tras navegar atrás/adelante repetidas veces.
- [ ] Sin jank en transiciones, sheets ni teclado.
- [ ] Tamaño de bundle/app revisado; Hermes y release verificados.
- [ ] Política EAS Update/OTA documentada y probada; fugas de recursos liberadas.
