# Motion and gestures

Motion exists to explain a state change, a spatial relationship or cause and
effect. If it explains nothing, remove it. The interface uses few movements, short
and consistent.

## Principles

- **Causal:** what enters or leaves the screen shows where it comes from and where it goes.
- **Short:** UI ≤300 ms; press 90 ms; state 150 ms; transition 250–300 ms.
- **Physical:** springs to release controls, drag sheets and snap; timing
  ease-out for simple state changes.
- **UI thread:** animations in Reanimated worklets; never computed with `setState`
  per frame or with JS-thread blocking.
- **Transform and opacity only:** never animate `width`, `height`, `top`, `left` or
  colors that cause expensive layout/paint.
- **One authored moment per screen** at most (e.g. brief hero entrance); the rest
  is functional.

## Springs and reference timing

| Use | Configuration |
| --- | --- |
| Press-out | `withSpring(0, { damping: 18, stiffness: 320, mass: 0.7 })` |
| Sheet | `withSpring(target, { damping: 20, stiffness: 260, mass: 0.8 })` |
| Snackbar / toast | `withTiming(y, { duration: 180, easing: Easing.out(Easing.cubic) })` |
| Transition fade | `withTiming(opacity, { duration: 150 })` |
| Reduced motion | `withTiming(1, { duration: 120 })` or instant state |

- Use `useReducedMotion()` to skip transforms, parallax and stagger.
- Don't chain more than two animations in a gesture; if it adds choreography, cut it.

## Screen transitions

- Use the navigator's native transition by default (iOS push/pop, Android fade
  or shared axis). Don't invent custom transitions that break the back gesture or
  cost more than 300 ms.
- Modal: sheet for short, optional tasks; full screen only if the flow is deep and
  has its own URL/route.
- **Subpage:** slide/push with direction and scrim over the previous one; returns
  with the system back and the header button (touch area ≥44/48). See
  [`navegacion.md`](navegacion.md).
- Avoid a sheet feeling like a second app: same visual system as the rest.
- Respect direction: push enters from the side on iOS and returns with swipe;
  Android keeps back/predictive back.
- **Bottom/sticky fade:** the gradient over the bottom bar is static (don't
  animate content under it); when collapsing a large header use `useAnimatedScrollHandler`
  in a worklet, not `setState` per frame.
- **Pressed with depth:** if you use a visual "sinking" variant (inner shadow/subtle
  tone change), limit it to 90–150 ms, with no bounces or persistent decorative
  shadows; reduced motion uses a tone or opacity change.

## Gestures

Use `react-native-gesture-handler` with the declarative API (`Gesture.Pan()`,
`Gesture.Tap()`, `Gesture.LongPress()`, `Gesture.Fling()`), and `GestureDetector`.

- **Threshold:** confirm the gesture after 8–12 px or 150 ms so it doesn't compete with the tap.
- **Cancellation:** if the finger leaves the area or the gesture is cancelled, return
  to the initial state without running the action.
- **Velocity:** use `Fling`/velocity for the snap; don't wait for the finger to stop.
- **Only gestures with a visible shortcut:** if a gesture has no alternative
  (button/menu), add one for accessibility (WCAG 2.5.7).
- **Don't hijack the system gesture:** iOS edge back swipe, Android predictive
  back, general vertical scroll, pull-to-refresh.
- **Swipe actions:** secondary actions only; destructive with confirmation or
  undo; not the first primary action.
- **Long press:** visual feedback at the threshold (400–500 ms) + `Light` haptic;
  include an alternative if it replaces a button.

## Draggable sheets

- Fixed detents (e.g. 40% and 90%); drag with spring; close by drag, back
  button and system gesture.
- Visible handle; header with title and accessible close action.
- Respect safe areas; content scrolls inside the sheet, doesn't push the screen.
- One active sheet only; avoid sheets over sheets.

## Parallax and scroll

- Decorative parallax only if the brief asks for it and with minimal amplitude
  (<16 px); disabled with reduced motion.
- Header that collapses on scroll: use `useAnimatedScrollHandler` in a worklet;
  avoid recalculating in JS on every frame.
- Don't add blur/header scaling effects without measuring the cost.

## Reduced motion

- Detect `useReducedMotion()` or `AccessibilityInfo.isReduceMotionEnabled` and listen
  for changes (`addEventListener('reduceMotionChanged')`).
- Replace scale/parallax/slide with a 120 ms fade or an instant change.
- Always keep the state signal (text, icon, layout) even without animation.
- Don't remove touch/haptic feedback for reduced motion; they are different channels.

## Checklist

- [ ] Each animation explains state, space or cause.
- [ ] Durations within tokens; nothing >300 ms in UI.
- [ ] Transform/opacity only; no expensive layout animation.
- [ ] Gestures with threshold, cancellation and an accessible alternative.
- [ ] System back gestures respected.
- [ ] Reduced motion implemented and tested.
- [ ] Sheet with detents, handle and safe areas.
