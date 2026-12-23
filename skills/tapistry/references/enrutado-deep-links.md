# Enrutado y deep links

Las rutas son la columna vertebral de la app: navegación, back, deep links,
notificaciones y restauración de estado pasan por ellas. Define rutas reales,
tipadas, protegidas y verificables. La estructura base está en
[`navegacion.md`](navegacion.md).

## Rutas y params

- Una ruta por pantalla real; params tipados (`/projects/[id]`, `/orders/[orderId]`).
- Valida **todo** param antes de usarlo: id con formato/whitelist, query string
  permitido, nunca interpolado en una URL sin codificar.
- Params que son estado (filtros, búsqueda, tab activo) se pueden poner en la URL
  para que el deep link y el back funcionen; el estado efímero (teclado, modal)
  no va en la URL.
- `notFound`/estado vacío cuando el id no existe o no es accesible; no pantallas en
  blanco ni crash.
- Agrupa por dominio (`app/(tabs)/...`, `app/projects/[id].tsx`) y usa grupos de
  layout para providers y guards, sin duplicar headers.

## Enrutado protegido

- Comprueba sesión/permiso **antes de renderizar** la pantalla profunda; si falta,
  redirige a login/permiso con el destino preservado (`redirect`/returnTo).
- Mientras se hidrata la sesión, muestra splash/skeleton, no un flash de login.
- Guard a nivel de layout/grupo (p. ej. `(tabs)/_layout`), no repeticiones por
  pantalla; una pantalla puede añadir su comprobación fina de permiso.
- Un usuario autenticado que abre `/login` se redirige a la home; evita bucles de
  redirección con un estado explícito (`checking | signedIn | signedOut`).
- No lleves el token en la URL ni en params; la sesión vive en SecureStore.

## Deep links: configuración operativa

- **Scheme propio** (`myapp://`), **universal links** (`https://myapp.example/...`)
  y **App Links** documentados en el proyecto.
- `app.config.ts`/`app.json` (Expo Router) con `scheme`, `associatedDomains` (iOS)
  y `intentFilters` (Android); no dupliques configuración en dos sitios.
- Para universal links/App Links publica y verifica `apple-app-site-association`
  (iOS) y `.well-known/assetlinks.json` (Android) en el dominio; comprueba la
  verificación con las herramientas del sistema, no asumas que "ya funciona".
- `Linking.createURL`/`getInitialURL` para cold start; si la app ya está abierta,
  el listener de URL debe navegar sin remontar la app.
- Llega con back stack coherente: un link a `/projects/42` debe dejar atrás
  `tabs → projects → project 42`, no cerrar la app al dar atrás.
- Deep links desde notificaciones/push usan el mismo validador de rutas y
  permisos; el payload se valida antes de navegar.
- Prueba con la app cerrada (cold start), en background y en foreground, en iOS y
  Android; documenta URLs de prueba por entorno.

## Estado, back y protección

- Conserva el estado de cada tab al alternar (no remontes sin motivo); el scroll
  de la lista puede restaurarse al volver del detalle.
- `useLocalSearchParams` (o params tipados del navigator) con fallback cuando el
  param falta o es inválido.
- Sheet/modal con ruta propia (`presentation: 'modal'`/`'formSheet'` si el router
  lo soporta) para flujos profundos; los sheets de tarea corta pueden no tener
  ruta si no necesitan deep link.
- Protección de cambios sin guardar: `usePreventRemove`/guard del navigator con
  confirmación accesible; no uses `BackHandler` para bloquear el back sistemático
  sin motivo.
- `BackHandler` solo para confirmación/limpieza real; en Android respeta el
  predictive back y no lo secuestres.
- Restauración de estado de navegación si el sistema mata la app en segundo plano
  (si el proyecto lo soporta): hidrata sin duplicar stack.

## Seguridad de enlaces

- Trata cualquier URL entrante como no confiable: esquema permitido, host
  permitido, ruta en whitelist.
- No abras WebViews ni URLs externas desde un deep link sin confirmación; valida
  antes de `Linking.openURL`.
- No incluyas tokens, PII ni secretos en la URL; si un enlace de auth lleva un
  código temporal, valídalo y cadúcalo.
- Detalle en [`seguridad-privacidad.md`](seguridad-privacidad.md).

## Ejemplo de configuración

```ts
// app.config.ts (extracto)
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
// app/(app)/_layout.tsx (extracto)
export default function ProtectedLayout() {
  const { status } = useSession();
  if (status === 'checking') return <SplashGate />;
  if (status !== 'signedIn') {
    return <Redirect href={{ pathname: '/login', params: { returnTo: '/projects' } }} />;
  }
  return <Stack />;
}
```

- Usa la API real de tu versión de Expo Router/React Navigation; los nombres de
  los ejemplos son orientativos.
- Enlaza el código anterior con la gestión de sesión de [`auth-y-sesion.md`](auth-y-sesion.md).

## Pruebas y checklist

- [ ] Rutas reales, params tipados y validados; `notFound`/vacío con salida.
- [ ] Guard de sesión/permiso en layout; splash durante hidratación; sin bucles.
- [ ] `scheme`, universal links/App Links configurados y verificados en dominio.
- [ ] Cold start, background y foreground probados en ambas plataformas.
- [ ] Back stack coherente en deep links y sheets/modales con ruta.
- [ ] Cambios sin guardar protegidos; back del sistema funcionando.
- [ ] URLs entrantes validadas; sin secretos/PII en la URL.
