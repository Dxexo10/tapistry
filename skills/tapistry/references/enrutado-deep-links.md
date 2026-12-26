# Routing and deep links

Routes are the backbone of the app: navigation, back, deep links,
notifications and state restoration all go through them. Define real, typed,
protected and verifiable routes. The base structure is in
[`navegacion.md`](navegacion.md).

## Routes and params

- One route per real screen; typed params (`/projects/[id]`, `/orders/[orderId]`).
- Validate **every** param before using it: id with format/whitelist, allowed
  query string, never interpolated into a URL without encoding.
- Params that are state (filters, search, active tab) can go in the URL
  so that the deep link and back work; ephemeral state (keyboard, modal)
  doesn't go in the URL.
- `notFound`/empty state when the id doesn't exist or isn't accessible; no blank
  screens or crashes.
- Group by domain (`app/(tabs)/...`, `app/projects/[id].tsx`) and use layout
  groups for providers and guards, without duplicating headers.

## Protected routing

- Check session/permission **before rendering** the deep screen; if missing,
  redirect to login/permission with the destination preserved (`redirect`/returnTo).
- While the session is hydrating, show a splash/skeleton, not a flash of login.
- Guard at layout/group level (e.g. `(tabs)/_layout`), not repeated per
  screen; a screen can add its own fine-grained permission check.
- An authenticated user who opens `/login` is redirected to home; avoid redirect
  loops with an explicit state (`checking | signedIn | signedOut`).
- Don't carry the token in the URL or in params; the session lives in SecureStore.

## Deep links: operational configuration

- **Own scheme** (`myapp://`), **universal links** (`https://myapp.example/...`)
  and **App Links** documented in the project.
- `app.config.ts`/`app.json` (Expo Router) with `scheme`, `associatedDomains` (iOS)
  and `intentFilters` (Android); don't duplicate configuration in two places.
- For universal links/App Links publish and verify `apple-app-site-association`
  (iOS) and `.well-known/assetlinks.json` (Android) on the domain; check
  verification with the system tools, don't assume "it already works".
- `Linking.createURL`/`getInitialURL` for cold start; if the app is already open,
  the URL listener must navigate without remounting the app.
- Arrive with a coherent back stack: a link to `/projects/42` must leave behind
  `tabs → projects → project 42`, not close the app on going back.
- Deep links from notifications/push use the same route and permission
  validator; the payload is validated before navigating.
- Test with the app closed (cold start), in background and in foreground, on iOS and
  Android; document test URLs per environment.

## State, back and protection

- Keep each tab's state when switching (don't remount without a reason); the list
  scroll can be restored when returning from detail.
- `useLocalSearchParams` (or typed navigator params) with a fallback when the
  param is missing or invalid.
- Sheet/modal with its own route (`presentation: 'modal'`/`'formSheet'` if the router
  supports it) for deep flows; short-task sheets may not have a route if they don't need a deep link.
- Unsaved changes protection: `usePreventRemove`/navigator guard with
  accessible confirmation; don't use `BackHandler` to block system back
  without a reason.
- `BackHandler` only for real confirmation/cleanup; on Android respect
  predictive back and don't hijack it.
- Navigation state restoration if the system kills the app in the background
  (if the project supports it): hydrate without duplicating the stack.

## Link security

- Treat any incoming URL as untrusted: allowed scheme, allowed host,
  whitelisted route.
- Don't open WebViews or external URLs from a deep link without confirmation; validate
  before `Linking.openURL`.
- Don't include tokens, PII or secrets in the URL; if an auth link carries a
  temporary code, validate it and expire it.
- Details in [`seguridad-privacidad.md`](seguridad-privacidad.md).

## Configuration example

```ts
// app.config.ts (excerpt)
export default {
  expo: {
    scheme: 'myapp',
    ios: { associatedDomains: ['applinks:myapp.example'] },
    android: {
      intentFilters: [
        {
          action: 'VIEW',
          data: [{ scheme: 'https', host: 'myapp.example', pathPrefix: '/projects' }],
          category: ['BROWSABLE', 'DEFAULT'],
        },
      ],
    },
    plugins: ['expo-router'],
  },
};
```

```tsx
// app/(app)/_layout.tsx (excerpt)
export default function ProtectedLayout() {
  const { status } = useSession();
  if (status === 'checking') return <SplashGate />;
  if (status !== 'signedIn') {
    return <Redirect href={{ pathname: '/login', params: { returnTo: '/projects' } }} />;
  }
  return <Stack />;
}
```

- Use the real API of your Expo Router/React Navigation version; the names in
  the examples are illustrative.
- Link the code above with session management in [`auth-y-sesion.md`](auth-y-sesion.md).

## Testing and checklist

- [ ] Real routes, typed and validated params; `notFound`/empty with an exit.
- [ ] Session/permission guard in layout; splash during hydration; no loops.
- [ ] `scheme`, universal links/App Links configured and verified on the domain.
- [ ] Cold start, background and foreground tested on both platforms.
- [ ] Coherent back stack on deep links and sheets/modals with a route.
- [ ] Unsaved changes protected; system back working.
- [ ] Incoming URLs validated; no secrets/PII in the URL.
