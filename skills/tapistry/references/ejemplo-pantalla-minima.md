# Ejemplo de pantalla mínima

Pantalla completa y mínima en React Native + Reanimated + expo-haptics. Ilustra
tokens, press feedback, haptics, safe areas, lista virtualizada y estados. Adapta
imports/rutas al proyecto; no es una plantilla cerrada. Versión copiable en
`assets/ejemplo-pantalla.tsx`, junto a `tokens.ts`, `haptics.ts` y
`tactile-pressable.tsx`.

## 1. Base táctil reutilizable

Ver la receta completa en [`tacto.md`](tacto.md). Resumen de la API:

```tsx
<TactilePressable
  haptic="medium"               // 'none' | 'selection' | 'light' | 'medium' | 'heavy'
  accessibilityRole="button"
  accessibilityLabel="Agregar tarea"
  onPress={...}
>
  <Text variant="label">Agregar tarea</Text>
</TactilePressable>
```

## 2. Pantalla "Hoy"

```tsx
// app/(tabs)/index.tsx
import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Text } from '@/components/ui/text';
import { TactilePressable } from '@/components/ui/tactile-pressable';
import { tokens } from '@/lib/tokens';

type Task = { id: string; title: string; done: boolean };

const initialTasks: Task[] = [
  { id: '1', title: 'Revisar propuesta', done: false },
  { id: '2', title: 'Enviar factura', done: true },
];

export default function TodayScreen() {
  const insets = useSafeAreaInsets();
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }, []);

  const pending = tasks.filter((t) => !t.done).length;

  return (
    <View
      style={[
        styles.screen,
        { paddingTop: insets.top + tokens.space[4], paddingBottom: insets.bottom },
      ]}
    >
      <View style={styles.header}>
        <Text variant="title">Hoy</Text>
        <Text variant="body-sm" tone="secondary">
          {pending === 0 ? 'Todo al día' : `${pending} pendientes`}
        </Text>
      </View>

      {tasks.length === 0 ? (
        <View style={styles.empty}>
          <Text variant="headline">No hay tareas</Text>
          <Text variant="body-sm" tone="secondary">
            Crea la primera para empezar.
          </Text>
        </View>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          ItemSeparatorComponent={Separator}
          renderItem={({ item }) => (
            <TaskRow task={item} onToggle={toggleTask} />
          )}
        />
      )}

      <TactilePressable
        haptic="medium"
        accessibilityRole="button"
        accessibilityLabel="Agregar tarea"
        onPress={() => router.push('/task/new')}
        style={styles.primary}
      >
        <Text variant="label" style={styles.primaryLabel}>
          Agregar tarea
        </Text>
      </TactilePressable>
    </View>
  );
}

function TaskRow({
  task,
  onToggle,
}: {
  task: Task;
  onToggle: (id: string) => void;
}) {
  return (
    <TactilePressable
      haptic="light"
      accessibilityRole="checkbox"
      accessibilityState={{ checked: task.done }}
      accessibilityLabel={task.title}
      onPress={() => onToggle(task.id)}
      style={styles.row}
    >
      <View style={[styles.check, task.done && styles.checkDone]} />
      <Text variant="body" style={task.done ? styles.doneTitle : undefined}>
        {task.title}
      </Text>
    </TactilePressable>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  header: { paddingHorizontal: tokens.space[5], paddingBottom: tokens.space[4] },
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
    borderColor: tokens.color.border,
  },
  checkDone: {
    backgroundColor: tokens.color.accent,
    borderColor: tokens.color.accent,
  },
  doneTitle: { color: tokens.color.inkSecondary, textDecorationLine: 'line-through' },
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
  primary: {
    margin: tokens.space[5],
    marginBottom: tokens.space[4],
    minHeight: 48,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryLabel: { color: tokens.color.accentInk },
});
```

## 3. Qué ilustra

- **Tokens semánticos** en lugar de valores sueltos.
- **Press feedback** y haptics vía `TactilePressable` (un componente, un criterio).
- **Lista** con `FlatList` y separador sangrado; fila ≥56 pt.
- **Checkbox** con `accessibilityRole` + `accessibilityState.checked`.
- **Safe areas** arriba (header) y abajo (botón primario + inset).
- **Estados** vacío y conteo; un solo primary; una sola tarea por fila.

## 4. Lo que omite (añádelo según el proyecto)

- Datos reales (query hook + repositorio), loading skeleton, error con reintento,
  offline y permisos.
- `Text` real con escala tipográfica, `tabular-nums` y Dynamic Type.
- Iconografía real (una familia, `accessibilityElementsHidden` si es decorativa).
- Test RNTL del press + haptic y captura en 320/375/430 px.
