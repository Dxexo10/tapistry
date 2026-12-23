# Recetas de código

Snippets de referencia para los cinco patrones de `patrones-interaccion.md` y su
capa táctil. Son orientativos: adáptalos a la versión de las librerías y a los
tokens del proyecto. Las plantillas completas están en `assets/`.

Dependencias de referencia: `react-native-reanimated`,
`react-native-gesture-handler`, `@gorhom/bottom-sheet`, `expo-haptics`,
`react-native-safe-area-context`, `expo-router` o `@react-navigation/native`.

## Base: tokens, haptics y TactilePressable

Usa `assets/tokens.ts`, `assets/haptics.ts` y `assets/tactile-pressable.tsx`
tal cual o adaptados. El press feedback es:

```tsx
// onPressIn: withTiming(1, { duration: 90 })
// onPressOut: withSpring(0, { damping: 18, stiffness: 320, mass: 0.7 })
// transform: scale(1 - pressed * 0.03), opacity: 1 - pressed * 0.08
```

`TactilePressable` ya aplica el haptic en `onPress` y respeta `disabled`,
`accessibilityState` y reduced motion.

## 01. Tab Bar item

```tsx
function TabItem({
  label,
  icon,
  active,
  onPress,
}: {
  label: string;
  icon: React.ReactNode;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <TactilePressable
      haptic={active ? 'none' : 'selection'}
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={styles.tabItem}
    >
      {icon}
      <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>
        {label}
      </Text>
    </TactilePressable>
  );
}
```

- El contenedor de la barra respeta `Math.max(insets.bottom, 8)`.
- Activo: `color: accent` + indicador; inactivo: `inkSecondary`.
- No pongas haptic cuando el tab ya está activo.

## 02. Bottom sheet

```tsx
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';

const sheetRef = useRef<BottomSheet>(null);

<BottomSheet
  ref={sheetRef}
  snapPoints={['40%', '90%']}
  enablePanDownToClose
  backgroundStyle={{ backgroundColor: tokens.color.surface }}
  handleIndicatorStyle={{ backgroundColor: tokens.color.fieldBorder }}
  onClose={() => onClosed?.()}
>
  <BottomSheetView style={styles.sheetContent}>
    <View style={styles.sheetHeader}>
      <Text accessibilityRole="header" style={styles.sheetTitle}>
        {title}
      </Text>
      <TactilePressable
        haptic="light"
        accessibilityRole="button"
        accessibilityLabel="Cerrar"
        onPress={() => sheetRef.current?.close()}
      >
        {/* icono de cerrar */}
      </TactilePressable>
    </View>
    {children}
  </BottomSheetView>
</BottomSheet>
```

- Envuelve la app en `GestureHandlerRootView` y ten Reanimated configurado.
- Alternativa accesible al arrastre: botón de cerrar + back del sistema.
- El contenido scrolleable va dentro del sheet (FlatList/ScrollView propio).
- Al cerrar, devuelve el foco al disparador.

## 03. Swipe Cards

```tsx
const WIDTH = Dimensions.get('window').width;

function SwipeCard({ onDecide }: { onDecide: (d: 'accept' | 'reject') => void }) {
  const x = useSharedValue(0);

  const pan = Gesture.Pan()
    .onUpdate((e) => {
      x.value = e.translationX;
    })
    .onEnd((e) => {
      const commit =
        Math.abs(x.value) > WIDTH * 0.33 || Math.abs(e.velocityX) > 800;

      if (commit) {
        const direction = x.value > 0 ? 'accept' : 'reject';
        x.value = withTiming(
          Math.sign(x.value || e.velocityX) * WIDTH * 1.4,
          { duration: 200 },
          () => {
            runOnJS(onDecide)(direction);
          },
        );
        runOnJS(playHaptic)('medium');
      } else {
        x.value = withSpring(0, { damping: 18, stiffness: 320, mass: 0.7 });
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: x.value },
      { rotate: `${(x.value / WIDTH) * 12}deg` },
    ],
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.card, animatedStyle]}>
        {/* contenido */}
      </Animated.View>
    </GestureDetector>
  );
}
```

- Los botones aceptar/rechazar son obligatorios como alternativa accesible y
  para usuarios de lector de pantalla.
- Anuncia la carta y su posición ("Carta 2 de 8"); tras decidir, enfoca la
  siguiente o los botones.
- Reduced motion: sin rotación; transición de fade/deslizamiento corto.
- Mantén el mazo en `FlatList`/`View` con solo la carta superior animada.

## 04. Onboarding Carousel

```tsx
function Onboarding({ slides }: { slides: Slide[] }) {
  const listRef = useRef<FlatList<Slide>>(null);
  const [index, setIndex] = useState(0);

  const goTo = (next: number) => {
    const clamped = Math.max(0, Math.min(next, slides.length - 1));
    listRef.current?.scrollToIndex({ index: clamped, animated: true });
    setIndex(clamped);
    void playHaptic('selection');
    AccessibilityInfo.announceForAccessibility(
      `Paso ${clamped + 1} de ${slides.length}`,
    );
  };

  return (
    <View style={styles.screen}>
      <FlatList
        ref={listRef}
        data={slides}
        horizontal
        pagingEnabled
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const next = Math.round(
            e.nativeEvent.contentOffset.x / Dimensions.get('window').width,
          );
          if (next !== index) {
            setIndex(next);
            void playHaptic('selection');
          }
        }}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <Text accessibilityRole="header" style={styles.slideTitle}>
              {item.title}
            </Text>
            <Text style={styles.slideBody}>{item.body}</Text>
          </View>
        )}
      />
      <View style={styles.dots} accessibilityElementsHidden>
        {slides.map((slide, i) => (
          <View
            key={slide.id}
            style={[styles.dot, i === index && styles.dotActive]}
          />
        ))}
      </View>
      {index < slides.length - 1 ? (
        <TactilePressable
          haptic="light"
          accessibilityRole="button"
          accessibilityLabel="Saltar"
          onPress={() => goTo(slides.length - 1)}
        >
          <Text style={styles.secondary}>Saltar</Text>
        </TactilePressable>
      ) : null}
      <TactilePressable
        haptic="medium"
        accessibilityRole="button"
        accessibilityLabel={index === slides.length - 1 ? 'Empezar' : 'Siguiente'}
        onPress={() =>
          index === slides.length - 1 ? onDone() : goTo(index + 1)
        }
        style={styles.primary}
      >
        <Text style={styles.primaryLabel}>
          {index === slides.length - 1 ? 'Empezar' : 'Siguiente'}
        </Text>
      </TactilePressable>
    </View>
  );
}
```

- Máximo 3 páginas; "Saltar" visible; sin autoplay.
- Los dots son decorativos para el lector (`accessibilityElementsHidden`) y
  siempre hay botones de avance.
- Persiste el completado para no repetir el onboarding.

## 05. Floating Action Button

```tsx
function Fab({ onPress, icon, label }: { onPress: () => void; icon: React.ReactNode; label: string }) {
  return (
    <TactilePressable
      haptic="medium"
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={styles.fab}
    >
      {icon}
    </TactilePressable>
  );
}
```

- Un solo FAB por pantalla; 56 dp; margen 16–24 sobre la safe area/tab bar.
- Posición: esquina inferior derecha; por encima de snackbars y del teclado.
- Si expande un speed dial: 2–4 hijos etiquetados, `accessibilityState` expanded
  en el disparador, `Escape`/tap fuera cierra y devuelve foco.
- No dupliques la acción en un botón primario visible de la misma pantalla.

## Comprobación rápida

- [ ] Press feedback en todos los controles (misma física que `tacto.md`).
- [ ] Haptic según `HAPTIC_MAP`; nada en scroll/disabled.
- [ ] Alternativa accesible en cada gesto (sheet, swipe, carousel).
- [ ] Safe areas e insets en tab bar, sheet, carousel y FAB.
- [ ] Reduced motion probado.
- [ ] Listas virtualizadas y solo lo necesario animado en el hilo UI.
