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
- [ ] Componentes con RNTL: press, disabled/loading, haptic mock.
- [ ] E2E de flujos críticos estable.
- [ ] Capturas en tamaños y temas soportados revisadas.
- [ ] Checklist manual de tacto/accesibilidad completada o declarada pendiente.
