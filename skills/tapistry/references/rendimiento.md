# Mobile performance

Performance is part of the touch: if the app stutters, the button feels dead.
Budget, measure, and fix on a real device (mid/low-tier if possible).

## Budgets

| Metric | Target |
| --- | --- |
| Frame at 60 Hz | 16.6 ms |
| Frame at 120 Hz | 8.3 ms |
| Press feedback | <50 ms, on the UI thread, independent of the JS thread |
| State change | 150–250 ms |
| Screen transition | 250–300 ms |
| Cold start (TTI) | <2 s on a mid-range device |
| Chunk/route | Lazy loaded; nothing heavy at startup |

## Animation and gestures

- Use **Reanimated worklets** on the UI thread; **Gesture Handler** for gestures.
- Only `transform` and `opacity`; avoid animating `width`, `height`, `top`, `left`,
  `margin`, shadows, or blur.
- Do not use `setState` per frame or animations with `Animated` on the JS thread (except
  a project library that already does it well).
- Layout animations (`LayoutAnimation`/`FadeIn`) only for one-off changes; not
  inside long lists.
- Press feedback must keep responding even when the JS thread is busy: use
  shared values + worklets.
- Defer heavy work outside of render and transitions (e.g. `InteractionManager`).

## Lists

- `FlashList` (or `SectionList` with a window) for long lists; **never** `ScrollView`.
- Stable `keyExtractor`; realistic `estimatedItemSize`; `getItemType` if there are
  variants; `memo`ized rows; avoid closures/inline functions in `renderItem`.
- Pagination/infinite with a threshold; do not load hundreds of rows at once.
- Fixed header outside the component that re-renders; separate filter state
  from list state when needed.
- `removeClippedSubviews`/windowing according to the library; native `refreshControl`.
- Small images in rows and correctly sized; never originals.

## Images and media

- `expo-image` with `cachePolicy`/`recyclingKey`, exact served size, `blurhash`
  placeholder or thumbnail; preload the next visible ones.
- Resize in CDN/build; use WebP/AVIF if applicable; avoid large PNGs.
- Play videos with a poster, no autoplay with sound; release on leaving the screen.

## Startup and navigation

- Hermes enabled; new architecture (Fabric/TurboModules) if the project allows it.
- Routes and features lazy loaded; defer analytics, SDKs, and non-critical work.
- `freezeOnBlur` (react-native-screens) on inactive screens; avoid re-render of
  hidden tabs.
- Reduce the bundle: avoid importing whole libraries; verify the bundle size
  with the project analyzer.
- Keep the splash until the first useful frame is ready; no blank screens.

## Memory and network

- Clean up listeners, timers, subscriptions, animations, and `AbortController`.
- Queries with `staleTime`/`gcTime`; avoid refetching on every focus without reason.
- Preload data when approaching the screen or after the transition, not during.
- Cache images and responses; retries with backoff; no refetch loops.

## Build and release

- **Bundle/app size:** check the project analyzer; avoid importing
  whole libraries, use specific imports, tree shaking, and resized assets.
  Hermes bytecode in release (no JIT).
- **Inline requires/lazy modules:** evaluate `inlineRequires`/lazy imports if the
  project supports them; routes are already lazy loaded.
- **EAS Update/OTA:** define a policy (only compatible JS/assets, versioning,
  channel/branch), test before publishing, and do not ship patches that break the native
  binary; document how to roll back. The native binary and the update must match.
- **Profile in release:** measure with a release build on device, not in dev;
  compare startup, memory, and frames before/after each important change.
- **Memory leaks:** listeners, timers, WebViews, maps, camera, players, and
  animations must release on unmount; test repeated navigation and backgrounding.
- **FlashList v2 / lists:** in new versions, review `estimatedItemSize`,
  `getItemType`, and `memo`; measure with the list profiler and do not assume
  virtualization solves everything.
- **React Compiler / New Architecture:** if the project uses them, validate that
  worklets and shared components work; avoid manual memoization that
  competes with the compiler. Otherwise, `React.memo`/selectors remain valid.
- **Benchmarks in CI (optional):** bundle size and startup time budget; fail the
  check if clearly exceeded, not with noisy comparisons.
- **Startup budget:** TTI <2 s on a mid-range device; record metrics
  (flash/useful frame) and review them after adding SDKs.

## Measure (do not guess)

- React Native DevTools Profiler / React DevTools.
- Android Studio Profiler (CPU, memory, frames) and Xcode Instruments (Time Profiler,
  Core Animation, Allocations).
- FlashList metrics and real FPS on device.
- Measure before/after and document the number; do not trust the feel in the emulator.

## Anti-patterns

- Animating full layout or shadows on scroll.
- Non-virtualized lists or non-memoized rows.
- Original images without resizing; huge PNGs.
- `useEffect` with dependencies that trigger a refetch loop.
- Heavy SDKs initialized at startup.
- Waiting for `onPress` to give feedback (loss of feel).

## Checklist

- [ ] Scroll at 60/120 fps on a real device.
- [ ] Press feedback responds with the JS thread busy.
- [ ] Long lists virtualized and stable.
- [ ] Images sized and cached.
- [ ] Startup measured; no heavy SDKs on the critical path.
- [ ] Memory stable after navigating back/forward repeatedly.
- [ ] No jank in transitions, sheets, or the keyboard.
- [ ] Bundle/app size reviewed; Hermes and release verified.
- [ ] EAS Update/OTA policy documented and tested; resource leaks released.
