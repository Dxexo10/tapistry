# Datos y estado

Arquitectura, contratos, queries, mutaciones, offline y almacenamiento. Adopta las
capas del proyecto; si no existen, esta separación es la base.

## Capas

```text
features/**   pantallas, componentes de dominio, hooks
components/** ui (primitivas), shared, charts
domain/**     modelos, reglas puras y agregaciones
data/**       contratos + adaptadores mock/HTTP
lib/**        tokens, labels, formatos, utilidades
app/**        router, providers, layout
```

- Un único punto de composición de datos; ninguna pantalla importa adaptadores
  concretos ni `fetch` directo.
- Una sola fuente por cifra: KPIs, listas, gráficos y exportaciones derivan del
  mismo estado/función pura.
- Dinero en la unidad mínima entera (céntimos) y formato local del proyecto.
- Fechas con utilidades del proyecto y fecha de referencia explícita.
- Filtros/búsqueda en estado de pantalla o parámetros de navegación; preferencias
  cosméticas en almacenamiento con fallback en memoria.

## Contratos y repositorios

- Define interfaces por dominio (`ProjectRepository`, `AuthRepository`) y adaptadores
  mock/HTTP; tests y modo ligero usan el mock.
- Los adaptadores traducen errores de red a errores de dominio tipados.
- Valida respuestas en el borde (Zod o equivalente); no confíes en el tipo del JSON.
- Inyecta el repositorio en un provider/composición única; las vistas reciben hooks.

## Queries (TanStack Query o equivalente)

- QueryKeys jerárquicas: `['<módulo>', 'list', params]`,
  `['<módulo>', 'detail', id]`, `['<módulo>', 'stats', range]`.
- Defaults sugeridos: `staleTime` 30–60 s para listas, `gcTime` 5–10 min; ajusta al
  dominio. No refetchees en cada foco si los datos son frescos.
- `refetchOnWindowFocus`/`focusManager` configurado para móvil (AppState); refresca
  al volver al primer plano solo si corresponde.
- Paginación con `useInfiniteQuery` y cursor/página; conserva páginas previas.
- Invalidación precisa tras mutaciones; evita invalidar todo.
- Estados que la UI debe manejar: loading inicial, refetch en segundo plano, vacío,
  error con reintento, offline, sin permiso.

## Mutaciones y actualizaciones optimistas

- Mutación con `onMutate` optimista si el feedback inmediato aporta valor; guarda
  snapshot, aplica cambio, revierte en error (`onError`) y reconcilia en `onSettled`.
- No marques éxito visual hasta confirmar (o muestra estado "guardando") y luego
  dispara el haptic `Success`/`Error` correspondiente.
- Errores del servidor mapeados a campos del formulario; errores globales a snackbar
  con reintento.
- Idempotencia en acciones críticas (p. ej. `Idempotency-Key` si la API lo permite).

Ejemplo de hook:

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

## Offline y red

- Detecta conectividad (`@react-native-community/netinfo` o equivalente); muestra
  banner discreto y no bloquees el contenido en caché.
- Persiste caché de queries (persister con AsyncStorage/MMKV) si el producto lo pide.
- Reintentos con backoff; no martilles el servidor. Diferencia error de red de error
  del servidor.
- Acciones offline: encola o deshabilita con mensaje claro; nunca pierdas datos en
  silencio.

## Almacenamiento

| Dato | Almacenamiento |
| --- | --- |
| Tokens/credenciales | `expo-secure-store` / Keychain/Keystore |
| Preferencias (tema, filtros cosméticos) | MMKV o AsyncStorage |
| Caché de datos | Query persister (MMKV/AsyncStorage) |
| Archivos/binarios | FileSystem del proyecto, con limpieza |

- Nunca guardes secretos en AsyncStorage.
- Claves versionadas/prefijadas; migra o limpia si cambia el formato.
- Preferencias cosméticas: fallback en memoria si falla el storage.

## Estado local vs servidor

- Estado de servidor: query client, no lo dupliques en store global.
- Estado local de pantalla: `useState`/`useReducer`; formulario en RHF.
- Estado global real (sesión, tema, ajustes): store pequeño con selectores.
- Evita contextos gigantes que re-rendericen toda la app.

## Errores y límites

- `ErrorBoundary` por grupo de ruta/pantalla con UI de recuperación (no pantalla en blanco).
- Registra errores con contexto (pantalla, acción) sin datos sensibles.
- Mensajes de error accionables: qué pasó y qué hacer.

## Checklist

- [ ] Contratos y adaptadores; vistas sin red/storage directo.
- [ ] QueryKeys jerárquicas; invalidación e optimistic correctos.
- [ ] Estados de loading/vacío/error/offline/sin permiso en UI.
- [ ] Errores de servidor mapeados a campos.
- [ ] Secretos en SecureStore; caché/prefs en storage adecuado.
- [ ] Sin refetch en bucle; sin datos duplicados entre pantalla y query.
