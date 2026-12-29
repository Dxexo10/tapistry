# Minimal screen example

Complete, minimal screen in React Native + Reanimated + expo-haptics. It illustrates
tokens, press feedback, haptics, safe areas, a virtualized list and states. Adapt
the imports/paths to the project; it is not a closed template. A copyable version is in
`assets/ejemplo-pantalla.tsx`, alongside `tokens.ts`, `haptics.ts` and
`tactile-pressable.tsx`.

## 1. Reusable touch base

See the complete recipe in [`tacto.md`](tacto.md). API summary:

```tsx
<TactilePressable
  haptic="medium" // HapticKind: 'none' | 'selection' | 'light' | 'medium' | 'heavy' | 'success' | 'warning' | 'error'
  accessibilityRole="button"
  accessibilityLabel="Add task"
  onPress={() => onAddTask()}
>
  <Text>Add task</Text>
</TactilePressable>
```

## 2. "Today" screen

```tsx
import { useCallback, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  View,
  type ListRenderItem,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { tokens } from './tokens';
import { TactilePressable } from './tactile-pressable';

type Task = { id: string; title: string; done: boolean };

const initialTasks: Task[] = [
  { id: '1', title: 'Review proposal', done: false },
  { id: '2', title: 'Send invoice', done: true },
];

type TodayScreenProps = {
  onAddTask: () => void;
};

export function TodayScreen({ onAddTask }: TodayScreenProps) {
  const insets = useSafeAreaInsets();
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }, []);

  const pending = tasks.filter((task) => !task.done).length;

  const renderItem: ListRenderItem<Task> = ({ item }) => (
    <TactilePressable
      haptic="light"
      accessibilityRole="checkbox"
      accessibilityState={{ checked: item.done }}
      accessibilityLabel={item.title}
      onPress={() => toggleTask(item.id)}
      style={styles.row}
    >
      <View style={[styles.check, item.done && styles.checkDone]} />
      <Text style={[styles.body, item.done && styles.doneTitle]}>
        {item.title}
      </Text>
    </TactilePressable>
  );

  return (
    <View
      style={[
        styles.screen,
        {
          paddingTop: insets.top + tokens.space[4],
          paddingBottom: insets.bottom,
        },
      ]}
    >
      <View style={styles.header}>
        <Text accessibilityRole="header" style={styles.title}>
          Today
        </Text>
        <Text style={styles.secondary}>
          {pending === 0 ? 'All caught up' : `${pending} pending`}
        </Text>
      </View>

      {tasks.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>No tasks</Text>
          <Text style={styles.secondary}>Create the first one to get started.</Text>
        </View>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          ItemSeparatorComponent={Separator}
        />
      )}

      <TactilePressable
        haptic="medium"
        accessibilityRole="button"
        accessibilityLabel="Add task"
        onPress={onAddTask}
        style={styles.primary}
      >
        <Text style={styles.primaryLabel}>Add task</Text>
      </TactilePressable>
    </View>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  header: {
    paddingHorizontal: tokens.space[5],
    paddingBottom: tokens.space[4],
    gap: tokens.space[1],
  },
  title: {
    fontSize: tokens.type.title,
    fontWeight: '700',
    color: tokens.color.ink,
  },
  body: {
    fontSize: tokens.type.body,
    color: tokens.color.ink,
  },
  secondary: {
    fontSize: tokens.type.bodySm,
    color: tokens.color.inkSecondary,
  },
  list: { paddingBottom: tokens.space[12] },
  row: {
    minHeight: 56,
    paddingHorizontal: tokens.space[5],
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.space[3],
  },
  check: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: tokens.color.fieldBorder,
  },
  checkDone: {
    backgroundColor: tokens.color.accent,
    borderColor: tokens.color.accent,
  },
  doneTitle: {
    color: tokens.color.inkSecondary,
    textDecorationLine: 'line-through',
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: tokens.color.border,
    marginLeft: tokens.space[5] + 22 + tokens.space[3],
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: tokens.space[2],
    paddingHorizontal: tokens.space[5],
  },
  emptyTitle: {
    fontSize: tokens.type.headline,
    fontWeight: '600',
    color: tokens.color.ink,
  },
  primary: {
    margin: tokens.space[5],
    marginBottom: tokens.space[4],
    minHeight: 48,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryLabel: {
    fontSize: tokens.type.label,
    fontWeight: '600',
    color: tokens.color.accentInk,
  },
});
```

## 3. What it illustrates

- **Semantic tokens** instead of loose values.
- **Press feedback** and haptics via `TactilePressable` (one component, one criterion).
- **List** with `FlatList` and an indented separator; row ≥56 pt.
- **Checkbox** with `fieldBorder` (≥3:1) + `accessibilityRole` +
  `accessibilityState.checked`.
- **Safe areas** at the top (header) and bottom (primary button + inset).
- **States**: empty and count; a single primary; a single task per row.

## 4. What it omits (add it according to the project)

- Real data (query hook + repository), loading skeleton, error with retry,
  offline and permissions.
- Full type scale, `tabular-nums` and Dynamic Type (`allowFontScaling`).
- Real iconography (one family, `accessibilityElementsHidden` if decorative).
- RNTL test for press + haptic and screenshot at 320/375/430 px.
