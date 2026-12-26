# Maps and location

A map on mobile is a tactile, heavy surface: it consumes battery, network, and
attention. Use it only when geography changes the decision (find a place,
see a route, group by area); if it only shows an address, a text with
"Copy" is better.

## When to use a map

- **Yes:** locate nearby places, route orientation, point selection on a map,
  geographic grouping, live tracking if the domain requires it.
- **No:** showing a single address, a listing that reads fine as a list, a
  decorative dashboard, or a map that takes up half the screen with no action.
- Always have a fallback: a list of addresses and native "Open in Maps" to open the route
  in the system maps app.
- The map is one more component: `loading`, `empty`, `error`, `permission denied`,
  `offline` states and retry (`patrones-de-pantalla.md`).

## Location and permissions

- Ask for location **in context** (when opening "Near me" or "Use my location") and
  with a pre-explanation; see `permisos-y-capacidades.md` and
  `notificaciones-y-permisos.md`.
- Use **approximate location** if it is enough (neighborhood/city); precise only when the
  task requires it, and explain it.
- `while in use` first; `always` only if a background feature requires it,
  with reinforced explanation, store audit, and privacy policy.
- Denied/blocked: manual fallback (pick from a list, search by ZIP/city,
  drag the pin), explanation, and a link to Settings. Do not block the screen.
- Revalidate permissions when returning to `active`; the user may change them in Settings.
- Background location: use the allowed APIs, show the system indicator,
  define interval/distance with a battery criterion, and document the policy.
- Do not send precise coordinates to analytics/third parties without consent; minimize and
  round them if the product does not need precision.

## Map: interaction and layout

- **Center and zoom:** on open, frame the content (not an arbitrary scale);
  with a single address, a centered marker and a useful zoom; with a list, frame the
  points and add an accessible "recenter to my location".
- **Markers:** clear icon, effective 44/48 touch size (increase the hit area);
  clusters with a count and color/label if they exceed ~30–50; the selected marker
  is distinguished by shape/tone in addition to color.
- **Callout/bottom sheet:** marker detail goes in a sheet (not a bubble that
  covers the map); one clear primary action ("Directions", "View detail").
- **Controls:** my location, zoom/reset, and layers only if they add value; accessible
  buttons ≥44 pt, without covering content or the safe area; the map respects insets/notch.
- **Style:** maps with a light/dark theme coherent with the tokens (if the provider
  allows it) and the accent only on the marker/action; avoid saturation and noisy POIs if
  they are not relevant. Minimal, functional customization.
- **Attribution/legal:** respect the provider's terms and show attribution where
  applicable; do not crop mandatory logos.
- **Offline:** if the app promises it, download/store with limits and explain which
  area is available; offline, allow using the list/last known location.
- **Performance:** the map and markers may be the most expensive part of the screen; use
  clusters, add markers at the end, avoid a full re-render on pan, release the
  map/observers on unmount, and measure memory/battery.

## Accessibility

- The map is **not** the only representation: an equivalent list of places/addresses
  with labels and logical order; a "View as list" button.
- Markers with an accessible label (name + category) and an action; on selection,
  announce the result/sheet.
- Contrast of markers/labels and buttons; do not rely on color alone.
- RTL: controls and texts localized; the map orientation is not mirrored,
  but the UI is.
- Large text: callouts/buttons must not cut; avoid labels over the map
  that do not scale.
- Test with VoiceOver/TalkBack: list walkthrough, marker selection, detail,
  and "directions".

## Privacy and security

- Minimize permissions and data; do not open maps to untrusted URLs/externals without
  validation (see `seguridad-privacidad.md`).
- If you show the user's position next to other users, be explicit and
  allow turning it off; watch out for screenshots/notifications with location.
- "Open in Maps" links from server data: validate scheme/host and show
  confirmation if it leaves the known domain.
- Do not share exact location in logs, crashes, or analytics; use aggregated
  events.

## Testing and checklist

- [ ] Map only if it adds value; fallback in a list + open in the maps app.
- [ ] Permission in context, approximate if enough, denied/blocked with a fallback and
      Settings; background only if required and explained.
- [ ] Useful center/zoom, clusters, and a selected marker distinguishable without color.
- [ ] Accessible controls ≥44 pt, respecting insets, sheet for detail.
- [ ] Light/dark theme, provider with a coherent style, attribution respected.
- [ ] loading/empty/error/permission denied/offline states tested.
- [ ] Alternative accessible list and selection announcements.
- [ ] Performance/battery measured; map released on exit; no coordinates in logs.
