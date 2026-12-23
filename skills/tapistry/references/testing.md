# Testing móvil

Pirámide: dominio puro → datos → componente/pantalla → E2E crítico → checklist
manual de tacto/accesibilidad. Un test no sustituye ver el render en dispositivo.

## Dominio (unit)

- Reglas puras, agregaciones y formatos; sin React ni red.
- Funciones puras; contenido de eventos y casos límite (vacío, cero, muy grande).
- Este es el test más barato y más valioso; empieza por aquí.

## Datos (contratos)

- Testea adaptadores contra un mock HTTP/fixtures; errores, reintentos y validación
  de respuestas (Zod).
- Query hooks con `QueryClientProvider` de test, `renderHook` y estado de error/carga.
- Mutaciones: optimista aplicado, rollback en error e invalidación correcta.

## Componentes y pantallas (RNTL)

- `@testing-library/react-native`; consulta por `role`, `label`, `text` visible, no
  por `testID` salvo cuando no haya alternativa.
- Usa `userEvent`/`fireEvent` sobre el control real, no sobre el bottom-level.
- Verifica: press feedback (estado pressed visible), estado disabled/loading, se
  dispara `onPress` solo una vez, haptic mock llamado (o no) según el mapa.
- Mocks globales: `react-native-reanimated` (mock oficial), `react-native-gesture-handler`,
  `expo-haptics`; `jest.setup` con limpieza.
- Asíncronos con `findBy*`/`waitFor`; `act` solo cuando corresponda.
- Accesibilidad: assert de `accessibilityRole`, `accessibilityState` y `accessibilityLabel` en cada control; estado seleccionado/deshabilitado.

Ejemplo de test de tacto:

```tsx
import { render, userEvent } from '@testing-library/react-native';
import * as Haptics from 'expo-haptics';
import { PrimaryButton } from '../PrimaryButton';

jest.mock('expo-haptics');

it('dispara haptic medium al confirmar', async () => {
  const onPress = jest.fn();
  const user = userEvent.setup();
  const { getByRole } = render(<PrimaryButton label="Guardar" onPress={onPress} />);

  await user.press(getByRole('button', { name: 'Guardar' }));

  expect(onPress).toHaveBeenCalledTimes(1);
  expect(Haptics.impactAsync).toHaveBeenCalledWith('medium');
});
```

## Configuración reproducible

- Configura Jest una vez en el proyecto: `jest.config`, `jest.setup`, mocks
  oficiales y un helper de render. Sin esto, cada test inventa su setup.
- Mocks globales en `jest.setup.ts`: `react-native-reanimated` (mock oficial),
  `react-native-gesture-handler`, `expo-haptics`, `react-native-safe-area-context`
  y `expo-router`/navegador cuando aplique; limpia entre tests (`afterEach`).
- Helper `renderWithProviders` con `SafeAreaProvider`, `ThemeProvider`, query client
  de test y navegación en memoria; devuelve utilidades y no oculta el árbol.
- `testID`/labels semánticos estables por componente; factorías de fixtures por
  dominio (`makeTask`, `makeUser`) con overrides tipados.
- Mocks HTTP (MSW o adaptador mock del repositorio); nunca red real en unit.

Ejemplo de setup:

```ts
// jest.setup.ts
import 'react-native-gesture-handler/jestSetup';

jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.call = () => {};
  return Reanimated;
});

jest.mock('expo-haptics', () => ({
  selectionAsync: jest.fn(),
  impactAsync: jest.fn(),
  notificationAsync: jest.fn(),
}));
```

## Navegación, deep links, permisos y offline

- Tests de navegación con router en memoria: renderiza el layout real, navega,
  comprueba back stack, params y redirect de guard; no asserts solo sobre utils
  aisladas.
- Deep links: `Linking.getInitialURL`/listener mockeados para cold start y
  foreground; verifica ruta, auth y back stack (ver `enrutado-deep-links.md`).
- Permisos/notificaciones: mockea `expo-notifications`, `expo-local-authentication`
  y el permiso de cámara/ubicación; cubre concedido/denegado/bloqueado y
  `openSettings`.
- Offline/reintento: simula error de red, timeout y recuperación; assert de estado
  `offline`, reintento manual y rollback de mutación optimista.
- Gestos: usa `fireEvent`/`userEvent` con Gesture Handler mock; si el gesto es
  crítico, deja el E2E real para dispositivo (los unit mienten en física).
- Auth/sesión: `checking → signedIn → expired → signedOut`, refresh fallido y
  limpieza de tokens.

## E2E en el repo y CI

- Guarda los flujos Maestro en el repo (`.maestro/` o `e2e/`) por escenario
  crítico; no los generes al azar.
- Añade un script CI para tests unitarios/componentes en cada push y, si el
  proyecto lo permite, E2E en nightly o en labels manuales (los E2E de dispositivo
  sueltos son caros y flaky).
- Incluye un `smoke` mínimo en pull request (arrancar, login/demo, navegación
  principal) y ejecuta la suite completa en main/nightly.
- Captura artefactos (screenshots, logs) solo en fallo; limita reintentos a 1
  para no esconder flakiness.
- Dataset de prueba controlado (cuentas de test, entorno staging); nunca apuntes
  E2E a producción.

## E2E (Maestro recomendado; Detox si el proyecto ya lo usa)

- Cubre flujos críticos: login/entrada, crear/editar, navegación principal, error
  recuperable. No automatices todo.
- Maestro: YAML por flujo con `testID`/texto accesible; espera de elementos, no
  `sleep` fijo.
- Ejecuta en iOS y Android; un flujo por escenario; datos de prueba controlados.
- Evita selectores frágiles por índice; usa labels/testID semánticos.
- Reporta capturas en fallo; corrige el test inestable en vez de re-intentarlo a ciegas.

Ejemplo Maestro:

```yaml
appId: com.example.app
---
- launchApp
- tapOn:
    id: "new-project-button"
- inputText:
    id: "project-name-input"
    text: "Casa"
- tapOn: "Guardar"
- assertVisible: "Casa"
```

## Capturas y visual

- Snapshots en 320/375/430 px (y tablet si aplica) y en los temas soportados.
- Revisa el diff visual de verdad; no apruebes snapshots a ciegas.
- Verifica skeleton vs layout real, texto grande y estado vacío.

## Accesibilidad y manual

- Automated: asserts de roles/labels/states en RNTL; no hay axe completo para RN,
  así que complementa con revisión manual.
- Manual por release o al construir un componente crítico:
  - VoiceOver (iOS) y TalkBack (Android): recorrido principal, estados, foco.
  - Texto grande al máximo y reduced motion.
  - Un solo pulgar, safe areas, teclado externo.
  - Press feedback en dispositivo real y haptic al tacto.

## Iconos y comandos

Detecta los scripts reales:

```bash
npm run lint
npm run typecheck
npm run test
npm run test:e2e       # Maestro/Detox según proyecto
npx maestro test .maestro/
```

No informes una verificación sin ejecutarla y ver el resultado. Si falla, corrige
antes de cerrar. Apaga simuladores/dev servers al terminar.

## Checklist

- [ ] Dominio puro testeado; datos con mock HTTP.
- [ ] `jest.setup` y `renderWithProviders` reproducibles; mocks oficiales.
- [ ] Navegación/deep links/permisos/offline/auth cubiertos con mocks.
- [ ] Componentes con RNTL: press, disabled/loading, haptic mock.
- [ ] E2E de flujos críticos estable, en repo y con script CI.
- [ ] Capturas en tamaños y temas soportados revisadas.
- [ ] Checklist manual de tacto/accesibilidad completada o declarada pendiente.
