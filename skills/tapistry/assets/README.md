# Assets de código

Plantillas **reales y copiables** (TypeScript) para arrancar una pantalla con el
tacto y los tokens de Tapistry. Adáptalas al proyecto; si ya tienes un design
system, usa sus tokens en lugar de los valores de ejemplo.

| Archivo | Qué aporta |
| --- | --- |
| `tokens.ts` | Tokens semánticos de ejemplo (preset `tinta-minimal`), con `fieldBorder`, `focus`, elevación y motion |
| `haptics.ts` | Tipo `HapticKind`, mapa acción→haptic y `playHaptic` con preferencia global |
| `tactile-pressable.tsx` | `TactilePressable`: press-in 90 ms, spring de salida, haptic, reduced motion, disabled, focus, loading y selected |
| `theme-provider.tsx` | `ThemeProvider`/`useTheme`: preferencia `system|light|dark` persistida, tokens claro/oscuro y cambio en caliente |
| `ejemplo-pantalla.tsx` | Pantalla `TodayScreen`: lista, estados, safe areas y botón primario |

## Requisitos en tu proyecto

- React Native + TypeScript (modo estricto recomendado).
- `react-native-reanimated` (con su plugin de Babel configurado) y `expo-haptics`
  (o adapta `haptics.ts` a `react-native-haptic-feedback`/nativo).
- `react-native-safe-area-context` para `useSafeAreaInsets` en el ejemplo.

## Cómo integrarlas

1. Copia los archivos a `components/ui/` o `lib/` según la estructura del proyecto.
2. Sustituye los valores de `tokens.ts` por los tokens existentes; no dupliques
   variables ni hex sueltos en los componentes.
3. Ajusta `HAPTIC_MAP` si el producto usa otra nomenclatura de acciones.
4. Conecta `onAddTask` del ejemplo a la navegación real (expo-router/react-navigation).
5. Verifica el resultado en dispositivo: press feedback, haptics, lectores, texto
   grande, reduced motion y tamaños 320/375/430 px.
6. Ejecuta lint/typecheck/tests de tu proyecto tras integrar.

## Notas

- El press feedback usa `withTiming` en `onPressIn` y `withSpring` en `onPressOut`;
  respeta el contrato de `references/tacto.md`.
- `TactilePressable` hereda las props de `Pressable`: pásale `accessibilityRole`,
  `accessibilityLabel`, `accessibilityState` y `testID` como en el ejemplo.
- `TactilePressable` cubre default, pressed, focus, disabled, loading y selected.
  El estado **error** lo aporta el componente de producto (`TextField`/`Button`),
  con borde/icono/label y anuncio al lector.
- `tokens.ts` es el tema claro (`tinta-minimal`); `theme-provider.tsx` incluye el
  tema oscuro de referencia (`nocturno-suave`) derivado de los mismos roles. Adáptalo
  a MMKV/el storage del proyecto y añade StatusBar/navegación Android en la raíz.
- Estas plantillas no se compilan en este repo (no hay dependencias RN instaladas);
  son referencia para copiar y tipar en el proyecto destino.
