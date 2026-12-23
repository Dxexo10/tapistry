# QA de dispositivos y compatibilidad de versiones

Una app "funciona en mi simulador" no es una app. Define una matriz mínima de
dispositivos/estados, ejecútala por release y mantén una tabla de compatibilidad
de librerías para no descubrir breaking changes en producción.

## Matriz de dispositivos y estados

| Eje | Cobertura mínima | Por qué |
| --- | --- | --- |
| iOS | Última versión + una anterior relevante | Gestos back, Dynamic Island, tipografía |
| Android | Última + una LTS relevante; gama media/baja | Rendimiento, edge-to-edge, permisos |
| Tamaños | 320 (mínimo), 375–390 (base), 430, tablet/foldable si aplica | Reflow, textos largos, dos paneles |
| Muescas/islas | Dispositivo con notch/Isla + uno sin | Safe areas, status bar, insets laterales |
| Orientación/multiwindow | Portrait, landscape (si se soporta), split/fold | Layout, teclado, estado conservado |
| Tema | Claro, oscuro, cambio del sistema en caliente | Contraste, chrome, splash |
| Texto | Tamaño normal y máximo de accesibilidad | Layout, truncación, alturas |
| Accesibilidad | VoiceOver, TalkBack, Switch Control, reduced motion, Bold/Increase Contrast/Reduce Transparency | Flujos completos operables |
| Teclado | Teclado virtual (emoji/autocorrección/multilenguaje) + externo | Campos, overlays, foco |
| Red | Wi-Fi, 4G/5G, 3G/simulada lenta, offline, recuperación | Estados, reintentos, colas |
| Energía | Ahorro de energía/batería baja | Animaciones, background, red |
| Permisos | Concedido, denegado, bloqueado, cambios en Ajustes | Flujos con fallback |
| Ciclo de vida | Cold start, background→active, matar y reabrir | Sesión, borradores, deep links |
| Idioma | Español/locale base, idioma largo (alemán/francés), RTL (árabe/hebreo) | RTL, longitudes, formatos |
| Datos | Vacío, sin resultados, mucho volumen, error de servidor, datos corruptos | Estados reales |

- Minimal recomendado si no hay device farm: 1 iPhone reciente, 1 iPhone pequeño
  (o SE), 1 Android medio, 1 Android gama baja; simuladores para tamaños/locales.
- Ejecuta la **checklist manual de tacto/accesibilidad** (`testing.md`) en cada
  release y guarda evidencia de los flujos críticos.
- Device farm (BrowserStack/Sauce/Expo) para builds de release, no sustituye el
  pulgar en un dispositivo real.
- Cada hallazgo se reporta con: dispositivo/OS, build/version, pasos, captura,
  resultado esperado/real y severidad (P0–P3 de `SKILL.md`).

## Compatibilidad de librerías

Fija versiones compatibles y actualiza de forma deliberada. Nombres y límites son
orientativos; verifica siempre el release/de docs del proyecto.

| Dependencia | Nota de compatibilidad |
| --- | --- |
| Expo SDK / React Native | Actualiza SDK y RN juntos; `npx expo install --check`/`expo doctor`; prueba build nativo, no solo bundler |
| React | Sigue la versión que exige RN/SDK; no salte a una major sin revisar New Architecture/compiler |
| `react-native-reanimated` | `v3` estable maduro; `v4` ligado a worklets/New Architecture — revisa breaking changes de API/worklets y plugin Babel |
| `react-native-gesture-handler` | `v2` con nueva API de handlers; verifica gestos/sheets y `GestureHandlerRootView` raíz |
| `expo-router` | Versión alineada al SDK; cambios de API de linking/typed routes entre majors; revisa redirect/guards |
| `@tanstack/react-query` | v5 (o la del proyecto): API de `gcTime`/`isPending`; no mezcles docs v4 |
| `@shopify/flash-list` | `v2` con requisitos/beneficios nuevos; verifica `estimatedItemSize`/medición y New Arch |
| `expo-haptics` / `expo-notifications` | Cambios de permisos/canales en SDK recientes; requieren development build para push real |
| `react-native-safe-area-context` | Archivos de edge-to-edge y `useSafeAreaInsets`; revisa insets laterales en tablet |
| Testing (Jest/RNTL/Maestro/Detox) | RNTL/maestro versiones compatibles con RN; actualiza mocks cuando cambie Reanimated/Gesture |

- Pinnea versiones en `package.json`/lockfile; una actualización importante va en
  rama/PR propio con build nativo de release, smoke E2E y checklist manual.
- Lee cambios de breaking antes de subir major; anota en el README/CHANGELOG del
  proyecto la versión probada.
- No actualices dos majors de librerías críticas en el mismo release; aísla fallos.
- `npx expo install` fija versiones compatibles; evita `npm install` a ciegas para
  paquetes de Expo.
- En Expo Go faltan módulos nativos específicos (push real, widgets, etc.);
  valida en development build/release.
- Si un snippet de esta skill choca con una versión del proyecto, adapta la API y
  el editor/AGENTS del repo debe reflejar la versión real (no asumas nombres).

## Automatización y regresión

- CI: lint, typecheck, tests unitarios/componentes y validaciones de la skill.
- E2E crítico en CI/nightly con build real; smoke de release en dispositivo/farm.
- Snapshots visuales por tamaños y temas; revisa el diff, no apruebes a ciegas.
- Prueba de upgrade: rama con `expo install --fix`, build release, flujos críticos,
  memoria/arranque antes y después.
- Registra en el proyecto la versión de SDK/librerías y fecha de última QA manual.

## Checklist de release QA

- [ ] Matriz mínima cubierta: iOS/Android, tamaño pequeño/base/tablet, notch,
      texto máximo y tema claro/oscuro.
- [ ] Teclado virtual/externo, offline, permisos denegados/bloqueados y cold start
      probados.
- [ ] RTL y locale largo revisados; números/fechas localizados.
- [ ] VoiceOver/TalkBack/Switch Control y reduced motion en flujos críticos.
- [ ] Build de release (no dev) probado en dispositivo físico; device farm/smoke.
- [ ] `expo doctor`/`install --check` limpios; versiones de librerías documentadas.
- [ ] Hallazgos con severidad y owner; bloqueantes P0/P1 cerrados antes de tiendas.
- [ ] Evidencia/capturas de la checklist manual guardada con la versión.
