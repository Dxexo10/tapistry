# Data and state

Architecture, contracts, queries, mutations, offline and storage. Adopt the
project's layers; if they don't exist, this separation is the baseline.

## Layers

```text
features/**   screens, domain components, hooks
components/** ui (primitives), shared, charts
domain/**     models, pure rules and aggregations
data/**       contracts + mock/HTTP adapters
lib/**        tokens, labels, formats, utilities
app/**        router, providers, layout
```

- A single data composition point; no screen imports concrete adapters or calls
  `fetch` directly.
- One source per figure: KPIs, lists, charts and exports derive from the same
  state / pure function.
- Money in the minimum integer unit (cents) and the project's local format.
- Dates with the project's utilities and an explicit reference date.
- Filters/search in screen state or navigation params; cosmetic preferences in
  storage with in-memory fallback.

## Contracts and repositories

- Define interfaces per domain (`ProjectRepository`, `AuthRepository`) and
  mock/HTTP adapters; tests and Light mode use the mock.
- Adapters translate network errors into typed domain errors.
- Validate responses at the edge (Zod or equivalent); don't trust the JSON type.
- Inject the repository in a single provider/composition; views receive hooks.

## Queries (TanStack Query or equivalent)

- Hierarchical QueryKeys: `['<module>', 'list', params]`,
  `['<module>', 'detail', id]`, `['<module>', 'stats', range]`.
- Suggested defaults: `staleTime` 30–60 s for lists, `gcTime` 5–10 min; adjust to
  the domain. Don't refetch on every focus if the data is fresh.
- `refetchOnWindowFocus`/`focusManager` configured for mobile (AppState); refresh
  when returning to the foreground only if it applies.
- Pagination with `useInfiniteQuery` and cursor/page; keep previous pages.
- Precise invalidation after mutations; avoid invalidating everything.
- States the UI must handle: initial loading, background refetch, empty, error
  with retry, offline, permission denied.

## Mutations and optimistic updates

- Mutation with optimistic `onMutate` if immediate feedback adds value; save a
  snapshot, apply the change, roll back on error (`onError`) and reconcile in
  `onSettled`.
- Don't mark visual success until confirmed (or show a "saving" state) and then
  fire the corresponding `Success`/`Error` haptic.
- Server errors mapped to form fields; global errors to a snackbar with retry.
- Idempotency on critical actions (e.g. `Idempotency-Key` if the API allows it).

Hook example:

```ts
export function useProjects(params: ProjectFilters) {
  return useQuery({
    queryKey: ['projects', 'list', params],
    queryFn: () => projectRepository.list(params),
    staleTime: 30_000,
    select: (res) => ({ items: res.items, total: res.total }),
  });
}
```

## Offline and network

- Detect connectivity (`@react-native-community/netinfo` or equivalent); show a
  discreet banner and don't block cached content.
- Persist the query cache (persister with AsyncStorage/MMKV) if the product asks
  for it.
- Retries with backoff; don't hammer the server. Distinguish network errors from
  server errors.
- Offline actions: queue them or disable them with a clear message; never lose
  data silently.

## Storage

| Data | Storage |
| --- | --- |
| Tokens/credentials | `expo-secure-store` / Keychain/Keystore |
| Preferences (theme, cosmetic filters) | MMKV or AsyncStorage |
| Data cache | Query persister (MMKV/AsyncStorage) |
| Files/binaries | The project's FileSystem, with cleanup |

- Never store secrets in AsyncStorage.
- Versioned/prefixed keys; migrate or clean up if the format changes.
- Cosmetic preferences: in-memory fallback if storage fails.

## Local vs server state

- Server state: query client, don't duplicate it in a global store.
- Local screen state: `useState`/`useReducer`; form in RHF.
- Real global state (session, theme, settings): small store with selectors.
- Avoid giant contexts that re-render the whole app.

## Errors and limits

- `ErrorBoundary` per route group/screen with recovery UI (not a blank screen).
- Log errors with context (screen, action) and no sensitive data.
- Actionable error messages: what happened and what to do.

## Checklist

- [ ] Contracts and adapters; views with no direct network/storage access.
- [ ] Hierarchical QueryKeys; correct invalidation and optimistic updates.
- [ ] Loading/empty/error/offline/permission denied states in the UI.
- [ ] Server errors mapped to fields.
- [ ] Secrets in SecureStore; cache/prefs in the right storage.
- [ ] No refetch loops; no data duplicated between screen and query.
