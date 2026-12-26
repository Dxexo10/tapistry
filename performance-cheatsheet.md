# Tapistry — Performance cheatsheet

Quick reference for mobile performance so touch feedback feels immediate.
Detail in
[`skills/tapistry/references/rendimiento.md`](skills/tapistry/references/rendimiento.md).

## Budgets

| Metric | Target |
| --- | --- |
| Frame (60 Hz) | 16.6 ms |
| Frame (120 Hz) | 8.3 ms |
| Response on first contact | < 50 ms, on the UI thread |
| Visual state change | 150–250 ms |
| Cold start (TTI) | < 2 s on a mid-range device |
| Scroll jank | 0 dropped frames in a typical list |
| Chunk / route | Lazy loading; no heavy imports at startup |

## Animation and gestures

- Animate with **Reanimated worklets** on the UI thread; Gesture Handler for gestures.
- `transform` and `opacity` only; never `width`, `height`, `top`, `left`.
- No `setState` per frame; use `useSharedValue`.
- Layout animations only for small, occasional changes.
- Do not animate elements with heavy shadows; avoid blur while moving.

## Lists

- `FlashList` (or `SectionList` with a window) for long lists; never `ScrollView`.
- Stable `keyExtractor`; real `estimatedItemSize`; `memo` rows; avoid inline
  closures in `renderItem`.
- Pagination/infinite scroll with a threshold; do not load everything before showing.
- Separate the list header from the component that re-renders.

## Images

- `expo-image` with `cachePolicy`, exact size (not huge originals), `blurhash`
  placeholder; preload the next visible item.
- Resize in build/CDN; avoid large PNGs; use WebP/AVIF if applicable.

## Startup and navigation

- Lazy-loaded routes and features; defer analytics and non-critical SDKs.
- `freezeOnBlur` on inactive screens (react-native-screens).
- Hermes enabled; new architecture (Fabric/TurboModules) if the project allows it.
- Lazy load heavy screens; do not run heavy work during render.

## Memory and network

- Clean up listeners, intervals, subscriptions, and `AbortController`.
- Query cache with `staleTime`/`gcTime`; avoid refetch on every focus.
- Prefetch data as the screen approaches; do not block the transition.

## Measure (do not guess)

- React Native DevTools Profiler; Android Studio Profiler; Xcode Instruments.
- FlashList metrics and real FPS on a mid/low-range device.
- Repeat the measurement before and after; document the number, not the feeling.

## Checklist

- [ ] Scroll at 60/120 fps on a real device (not just an emulator).
- [ ] Press feedback responds even when the JS thread is busy.
- [ ] Long lists virtualized and stable.
- [ ] Images sized and cached.
- [ ] Measured startup; no heavy SDKs on the critical path.
- [ ] Stable memory after navigating back/forward repeatedly.
