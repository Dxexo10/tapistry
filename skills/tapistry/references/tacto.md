# Tacto: feedback al toque y haptics

El tacto es la firma de esta skill. Un botón que responde tarde, se mueve bajo el
dedo o vibra en cada tap arruina la sensación. Este archivo define el contrato.

## Contrato de tacto

1. **Inmediatez:** el estado pressed aparece en `onPressIn` (<50 ms desde el primer
   contacto). Nunca esperes a `onPress` (que ocurre al soltar).
2. **Física:** al soltar o cancelar, el visual vuelve con un spring corto, no con
   un corte seco. La respuesta se siente como un objeto real.
3. **Contención:** el cambio visual es pequeño (≤3 % de escala) y la animación dura
   lo que tarda un dedo en reaccionar.
4. **Consistencia:** todos los botones, filas, chips y toggles comparten el mismo
   press state y los mismos tiempos.
5. **Causa-efecto:** el haptic corresponde a la acción (selección, impacto,
   notificación) y ocurre en el momento exacto del gesto o del resultado.
6. **Nunca sobre lo inactivo:** disabled, scroll, teclado o carga no disparan
   feedback táctil.

## Anatomía del press

| Fase | Trigger | Visual | Haptic |
| --- | --- | --- | --- |
| Reposo | — | `scale 1`, `opacity 1` | — |
| Press-in | `onPressIn` | `scale 0.97`, `opacity 0.92` en 90 ms | El que defina el control |
| Cancel / arrastrar fuera | `onPressOut` sin `onPress` | spring a `scale 1` | Ninguno |
| Press-out (tap válido) | `onPressOut` | spring a `scale 1` en ~180 ms | Éxito, si aplica |
| Disabled | — | `opacity 0.4`, sin scale | Ninguno |

- La zona de toque **no se mueve**: el transform escala el visual dentro del layout,
  nunca cambia position/size ni provoca reflow.
- Para superficies grandes (cards, filas, sheets) usa `scale 0.98` o solo `opacity`
  (0.9); si hay muchas filas, no escales cada una si se siente nervioso.
- En Android, combina el ripple nativo (`android_ripple`) con el feedback de escala
  solo si el proyecto lo permite; en iOS no hay ripple nativo: usa el press state.
- Si el control tiene icono animado, el icono responde junto con el contenedor; no
  añadas una segunda coreografía.

## Mapa de haptics

Usa la API disponible (`expo-haptics` en Expo, `react-native-haptic-feedback` o
nativo). Un haptic por intención; **nunca** combines varios.

| Acción | API (expo-haptics) | Fuerza |
| --- | --- | --- |
| Cambiar tab, segmento, chip, picker | `selectionAsync()` | selección |
| Toggle / switch / checkbox / radio | `impactAsync(Light)` | light |
| Botón secundario / ghost / icono | `impactAsync(Light)` | light |
| Acción primaria / confirmar | `impactAsync(Medium)` | medium |
| Acción destructiva confirmada | `impactAsync(Heavy)` | heavy (raro) |
| Soltar un ítem arrastrado en su sitio | `impactAsync(Medium)` | medium |
| Operación completada con éxito | `notificationAsync(Success)` | success |
| Error de operación | `notificationAsync(Error)` | error |
| Advertencia / límite alcanzado | `notificationAsync(Warning)` | warning |

Reglas:

- **No** en scroll, momentum, teclado, búsqueda mientras escribe ni cuando el
  usuario repite pulsaciones más rápido de ~150 ms.
- **No** en disabled ni en `onPressIn` si la acción puede cancelarse (el haptic va
  en la acción válida o en el resultado, no en el primer contacto salvo toggles).
- **No** en cada botón por inercia: el haptic refuerza lo importante, no lo rellena.
- El haptic **nunca** es el único feedback: siempre hay cambio visual, estado
  accesible y, si procede, cambio de contenido.
- Respeta una preferencia de usuario (`hapticsEnabled`) si el producto la ofrece;
  el ajuste del sistema no siempre permite desactivarlas.

## Long press y gestos

- Long press: al superar el umbral (400–500 ms) `impactAsync(Light)` y muestra
  progreso/cambio de estado; al soltar, `Light` o el haptic de la acción.
- Arrastrar para reordenar: haptic `Light` al elevar y `Medium` al soltar en sitio.
- Swipe para acción: `Light` al abrir; la acción en sí lleva su propio haptic al
  confirmarse. Acción destructiva: confirmación + `Warning`.
- Deslizar un sheet: no des vibración por cada píxel; `Light` al cruzar un detent
  si la UI lo soporta, o ninguno.

## Estados del control

| Estado | Visual | Comportamiento |
| --- | --- | --- |
| Default | `opacity 1`, fondo/label definidos | Recibe toque |
| Pressed | scale 0.97 + opacity 0.92 | Feedback inmediato |
| Focus (teclado ext.) | Anillo visible de 2–3 px | Navegable con Tab |
| Disabled | opacity 0.4 | Sin press state, sin haptic, no recibe toque |
| Loading | Spinner donde va el icono; texto y ancho estables | No re-dispara, no haptic hasta terminar |
| Error | Borde/ícono/label de error, sin cambiar el tamaño | Anuncia el error al lector |
| Selected | Fondo/acento/indicador + estado accesible | Haptic de selección al cambiar |

- Mientras carga, bloquea la acción (disabled) pero conserva la anchura para no
  mover el layout; el haptic de éxito/error va al concluir.
- El estado se comunica con color + forma/texto, nunca solo color.
- `accessibilityState={{ disabled, busy, selected }}` refleja el estado real.

## Movimiento reducido y preferencias

- `useReducedMotion()` (Reanimated) o `AccessibilityInfo.isReduceMotionEnabled`:
  - elimina scale, parallax y stagger;
  - sustituye por fade de 120 ms o cambio instantáneo;
  - conserva el cambio de estado y su anuncio accesible.
- El haptic puede mantenerse si el usuario no lo ha desactivado; no es movimiento.
- El sonido está **desactivado por defecto**; solo si el brief lo pide, sutil y
  nunca como sustituto del feedback visual.

## Receta reutilizable (React Native + Reanimated)

```tsx
import { Pressable, type PressableProps } from 'react-native';
import Animated, {
  useAnimatedStyle, useSharedValue, useReducedMotion,
  withSpring, withTiming,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type HapticKind = 'none' | 'selection' | 'light' | 'medium' | 'heavy';

const playHaptic = (kind: HapticKind) => {
  if (kind === 'selection') Haptics.selectionAsync();
  else if (kind === 'light') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  else if (kind === 'medium') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  else if (kind === 'heavy') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
};

export function TactilePressable({
  haptic = 'light',
  disabled,
  onPressIn,
  onPressOut,
  onPress,
  style,
  ...rest
}: PressableProps & { haptic?: HapticKind }) {
  const pressed = useSharedValue(0);
  const reduceMotion = useReducedMotion();

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: reduceMotion ? 1 : 1 - pressed.value * 0.03 }],
    opacity: 1 - pressed.value * 0.08,
  }));

  return (
    <AnimatedPressable
      {...rest}
      disabled={disabled}
      accessibilityState={{ disabled: !!disabled, ...(rest.accessibilityState ?? {}) }}
      onPressIn={(e) => {
        if (!disabled) pressed.value = withTiming(1, { duration: 90 });
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        pressed.value = withSpring(0, { damping: 18, stiffness: 320, mass: 0.7 });
        onPressOut?.(e);
      }}
      onPress={(e) => {
        if (!disabled && haptic !== 'none') playHaptic(haptic);
        onPress?.(e);
      }}
      style={[style, animatedStyle]}
    />
  );
}
```

Notas:

- `haptic` por defecto `light`; para un tab/segmento pasa `selection`, para la
  acción primaria `medium`.
- Si el tap abre una navegación, el haptic de selección debe ir en el momento del
  tap; el de destino no se repite.
- Para el éxito asíncrono, llama `Haptics.notificationAsync(Success)` cuando la
  mutación confirme, no antes.

## Checklist de satisfacción

- [ ] El press se ve en el primer contacto, no al soltar.
- [ ] Release con spring; sin rebotes visibles ni cortes.
- [ ] El layout no se mueve al presionar; la zona táctil es estable.
- [ ] Haptic coherente con el mapa; no hay dos seguidos en una acción.
- [ ] Nada vibra en scroll, teclado, disabled o carga.
- [ ] Estados loading/error/disabled con feedback claro y accesible.
- [ ] Reduced motion respetado; el estado sigue siendo comprensible.
- [ ] Funciona con una mano y con texto grande.
- [ ] El haptic no es nunca el único aviso.
