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
  haptic="medium" // HapticKind: 'none' | 'selection' | 'light' | 'medium' | 'heavy' | 'success' | 'warning' | 'error'
  accessibilityRole="button"
  accessibilityLabel="Agregar tarea"
  onPress={...}
>
  <Text style={...}>Agregar tarea</Text>
</TactilePressable>
```

## 2. Pantalla "Hoy"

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
  { id: '1', title: 'Revisar propuesta', done: false },
  { id: '2', title: 'Enviar factura', done: true },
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
          Hoy
        </Text>
        <Text style={styles.secondary}>
          {pending === 0 ? 'Todo al día' : `${pending} pendientes`}
        </Text>
      </View>

      {tasks.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>No hay tareas</Text>
          <Text style={styles.secondary}>Crea la primera para empezar.</Text>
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
        accessibilityLabel="Agregar tarea"
        onPress={onAddTask}
        style={styles.primary}
      >
        <Text style={styles.primaryLabel}>Agregar tarea</Text>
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

## 3. Qué ilustra

- **Tokens semánticos** en lugar de valores sueltos.
- **Press feedback** y haptics vía `TactilePressable` (un componente, un criterio).
- **Lista** con `FlatList` y separador sangrado; fila ≥56 pt.
- **Checkbox** con `fieldBorder` (≥3:1) + `accessibilityRole` +
  `accessibilityState.checked`.
- **Safe areas** arriba (header) y abajo (botón primario + inset).
- **Estados** vacío y conteo; un solo primary; una sola tarea por fila.

## 4. Lo que omite (añádelo según el proyecto)

- Datos reales (query hook + repositorio), loading skeleton, error con reintento,
  offline y permisos.
- Escala tipográfica completa, `tabular-nums` y Dynamic Type (`allowFontScaling`).
- Iconografía real (una familia, `accessibilityElementsHidden` si es decorativa).
- Test RNTL del press + haptic y captura en 320/375/430 px.
