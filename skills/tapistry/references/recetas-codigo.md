# Code recipes

Reference snippets for the five patterns in `patrones-interaccion.md`, their
touch layer, plus a shimmer skeleton and an optimistic mutation. They are guidance
only: adapt them to the library version and to the project's tokens. The complete
templates are in `assets/`.

Reference dependencies: `react-native-reanimated`,
`react-native-gesture-handler`, `@gorhom/bottom-sheet`, `expo-haptics`,
`react-native-safe-area-context`, `expo-router` or `@react-navigation/native`.

## Base: tokens, haptics and TactilePressable

Use `assets/tokens.ts`, `assets/haptics.ts` and `assets/tactile-pressable.tsx`
as is or adapted. The press feedback is:

```tsx
// onPressIn: withTiming(1, { duration: 90 })
// onPressOut: withSpring(0, { damping: 18, stiffness: 320, mass: 0.7 })
// transform: scale(1 - pressed * 0.03), opacity: 1 - pressed * 0.08
```

`TactilePressable` already applies the haptic in `onPress` and respects `disabled`,
`accessibilityState` and reduced motion.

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

- The bar container respects `Math.max(insets.bottom, 8)`.
- Active: `color: accent` + indicator; inactive: `inkSecondary`.
- Do not fire a haptic when the tab is already active.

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
        accessibilityLabel="Close"
        onPress={() => sheetRef.current?.close()}
      >
        {/* close icon */}
      </TactilePressable>
    </View>
    {children}
  </BottomSheetView>
</BottomSheet>
```

- Wrap the app in `GestureHandlerRootView` and have Reanimated configured.
- Accessible alternative to drag: a close button + the system back.
- Scrollable content goes inside the sheet (its own FlatList/ScrollView).
- On close, return focus to the trigger.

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
        {/* content */}
      </Animated.View>
    </GestureDetector>
  );
}
```

- The accept/reject buttons are mandatory as an accessible alternative and
  for screen reader users.
- Announce the card and its position ("Card 2 of 8"); after deciding, focus the
  next one or the buttons.
- Reduced motion: no rotation; short fade/slide transition.
- Keep the deck in a `FlatList`/`View` with only the top card animated.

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
      `Step ${clamped + 1} of ${slides.length}`,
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
          accessibilityLabel="Skip"
          onPress={() => goTo(slides.length - 1)}
        >
          <Text style={styles.secondary}>Skip</Text>
        </TactilePressable>
      ) : null}
      <TactilePressable
        haptic="medium"
        accessibilityRole="button"
        accessibilityLabel={index === slides.length - 1 ? 'Get started' : 'Next'}
        onPress={() =>
          index === slides.length - 1 ? onDone() : goTo(index + 1)
        }
        style={styles.primary}
      >
        <Text style={styles.primaryLabel}>
          {index === slides.length - 1 ? 'Get started' : 'Next'}
        </Text>
      </TactilePressable>
    </View>
  );
}
```

- Maximum 3 pages; "Skip" visible; no autoplay.
- The dots are decorative for the screen reader (`accessibilityElementsHidden`) and
  there are always advance buttons.
- Persist completion so the onboarding is not repeated.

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

- A single FAB per screen; 56 dp; 16–24 margin above the safe area/tab bar.
- Position: bottom right corner; above snackbars and the keyboard.
- If it expands a speed dial: 2–4 labeled children, `accessibilityState` expanded
  on the trigger, `Escape`/tap outside closes and returns focus.
- Do not duplicate the action in a visible primary button on the same screen.

## 06. Skeleton with shimmer

```tsx
function SkeletonBlock({
  width,
  height,
  radius = tokens.radius.sm,
}: {
  width: number;
  height: number;
  radius?: number;
}) {
  const reduceMotion = useReducedMotion();
  const progress = useSharedValue(0);

  useEffect(() => {
    if (reduceMotion) return;
    progress.value = withRepeat(
      withTiming(1, { duration: 1400, easing: Easing.inOut(Easing.quad) }),
      -1,
      false,
    );
  }, [progress, reduceMotion]);

  const sweepStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: (progress.value - 0.5) * width * 2 }],
  }));

  return (
    <View
      style={{
        width,
        height,
        borderRadius: radius,
        overflow: 'hidden',
        backgroundColor: tokens.color.border,
      }}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {reduceMotion ? null : (
        <Animated.View
          style={[
            {
              width: width * 0.6,
              height,
              backgroundColor: tokens.color.surface,
              opacity: 0.6,
            },
            sweepStyle,
          ]}
        />
      )}
    </View>
  );
}
```

- The skeleton repeats the real layout (image, title, two text lines); announce the
  loading state once on the container and hide the blocks from the screen reader.
- The sweep is load feedback: remove it when content arrives. Static block under
  reduced motion; no pulse and sweep at the same time.
- One sweep per skeleton region (not per row); transform/opacity only, on the UI
  thread.

## 07. Optimistic like (rollback on error)

```tsx
function useLike(postId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (liked: boolean) => api.setLike(postId, liked),
    onMutate: async (next) => {
      await queryClient.cancelQueries({ queryKey: ['post', postId] });
      const previous = queryClient.getQueryData<Post>(['post', postId]);
      queryClient.setQueryData<Post>(['post', postId], (post) =>
        post
          ? { ...post, liked: next, likes: post.likes + (next ? 1 : -1) }
          : post,
      );
      return { previous };
    },
    onError: (_error, _next, context) => {
      if (context?.previous) {
        queryClient.setQueryData(['post', postId], context.previous);
      }
      void playHaptic('error');
      showSnackbar({ message: "Couldn't update. Try again.", action: 'Retry' });
    },
    onSuccess: () => void playHaptic('success'),
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: ['post', postId] }),
  });
}
```

- Icon and count update immediately on tap (press feedback + `Light` haptic); the
  request runs in the background and rolls back only on error.
- `success` haptic after confirmation, `error` haptic on rollback; the snackbar
  offers retry. Keep the optimistic state accessible (`accessibilityState` reflects
  the final `liked` value and the label says "Liked"/"Like").
- Reconcile with the server in `onSettled`; don't mark success before it is
  confirmed (see `datos-y-estado.md`).

## Quick check

- [ ] Press feedback on every control (same physics as `tacto.md`).
- [ ] Haptic according to `HAPTIC_MAP`; nothing on scroll/disabled.
- [ ] Accessible alternative for each gesture (sheet, swipe, carousel).
- [ ] Safe areas and insets on tab bar, sheet, carousel and FAB.
- [ ] Reduced motion tested.
- [ ] Virtualized lists and only what is necessary animated on the UI thread.
