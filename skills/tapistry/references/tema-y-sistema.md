# Tema y sistema UI

El tema es una decisión estructural, no un filtro que se aplica al final. Define
una arquitectura única para claro, oscuro y preferencia del sistema, y deriva las
barras del sistema, el splash y la app switcher del mismo contrato semántico.

## Modelo de tema

- **Tres estados de preferencia:** `system`, `light`, `dark`. El default es
  `system` salvo que el brief pida otro.
- El tema resuelto (`effectiveScheme = preference === 'system' ? useColorScheme() : preference`)
  se calcula en un único `ThemeProvider`; las pantallas no leen `Appearance` directo.
- **Persistencia:** guarda solo la preferencia (MMKV/AsyncStorage; es cosmética), con
  fallback en memoria si el storage falla. No guardes colores ni tema resuelto.
- **Cambio en caliente:** al cambiar preferencia o ajuste del sistema, re-renderiza
  con tokens nuevos sin reiniciar la app; escucha `useColorScheme()`/`Appearance`.
- **Sistema antes que marca:** si el usuario elige claro/oscuro, respétalo; no
  fuerces el tema de marca por encima.
- `useReducedMotion` y preferencias de haptics son independientes del tema: no las
  acoples al esquema de color.

## Tokens de tema

- Usa siempre roles semánticos (`background`, `surface`, `ink`, `inkSecondary`,
  `inkTertiary`, `border`, `fieldBorder`, `accent`, `accentInk`, `danger`,
  `success`, `warning`, `focus`), nunca hex sueltos por pantalla.
- El tema oscuro deriva de los mismos roles; referencia:
  [`../presets/nocturno-suave.md`](../presets/nocturno-suave.md). Evita negro puro
  (`#000`) y blanco puro (`#FFF`) en superficies grandes.
- Superficies elevadas en oscuro: sube luminosidad de forma discreta por nivel;
  no reutilices la sombra clara como única separación.
- `fieldBorder` mantiene ≥3:1 en ambos temas; `border` sigue siendo decorativo.
- Mide contraste por tema con `check-contrast.mjs` (o el script del proyecto): texto
  4.5:1, UI y foco 3:1.
- Comprueba estados de éxito/error/warning en oscuro: los tonos saturados pierden
  contraste sobre fondos oscuros; ajusta el rol, no la opacidad a ojo.

## Implementación

```tsx
const ThemeContext = createContext<ThemeState | null>(null);

export function ThemeProvider({ children }: PropsWithChildren) {
  const system = useColorScheme();
  const [preference, setPreference] = useState<ThemePreference>(() =>
    readStoredPreference() ?? 'system',
  );
  const scheme = preference === 'system' ? (system ?? 'light') : preference;
  const theme = scheme === 'dark' ? darkTokens : tokens;

  const value = useMemo(
    () => ({ scheme, preference, setPreference: persistPreference, theme }),
    [scheme, preference],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme debe usarse dentro de ThemeProvider');
  return ctx;
}
```

- Monta el provider en la raíz (`app/_layout.tsx`) por encima de navegación y de
  cualquier componente que lea tokens.
- Usa `useTheme().theme.color.*` en estilos y en componentes compartidos; los
  valores de tipografía/espacio/radio no cambian por tema salvo que el brief lo pida.
- Puedes exponer `useTheme()` con `scheme` para ramas de plataforma o assets.

Plantilla copiable: [`../assets/theme-provider.tsx`](../assets/theme-provider.tsx).

## Barras del sistema y chrome

- **StatusBar:** `style` claro/oscuro según el tema (`light-content` en oscuro),
  nunca texto blanco sobre fondo claro; si hay header transparente, calcula el
  contraste con la superficie.
- **Android:** configura la barra de navegación y el `root background` con
  `expo-system-ui`/`SystemUI` o el equivalente del proyecto; en edge-to-edge controla
  los iconos y el color de fondo de las barras.
- **Splash:** fondo y asset del splash deben coincidir con el tema inicial para
  evitar flash blanco/negro; `expo-splash-screen` con `preventAutoHideAsync` hasta
  el primer frame útil.
- **App switcher / pantalla de bloqueo:** si el producto lo exige, cubre/desenfoca
  contenido sensible al pasar a segundo plano (ver `seguridad-privacidad.md`).
- **Teclado:** en iOS/Android no fuerces apariencia contraria al tema si el sistema
  la controla; si lo haces, verifica contraste de la barra de sugerencias.
- **Recursos por tema:** iconos y splash que deban verse en ambos temas se entregan
  en variantes o con fondo/transparencia que funcione en claro y oscuro; no asumas
  un único PNG.

## Color dinámico (Material You) y marca

- Material You (`dynamicColor`/palette system) es **opcional**: solo si el brief lo
  pide y el proyecto lo soporta; no sustituye a los roles semánticos.
- Si se activa, deriva `accent`/`accentInk` del color dinámico y vuelve a medir
  contraste; no dejes `accentInk` fijo.
- La marca puede imponer paleta; el tema oscuro debe tener una versión de marca
  revisada, no una inversión automática.

## Qué evitar

- Duplicar `if (dark)` por pantalla o por componente en vez de usar tokens.
- Guardar el tema resuelto en storage (queda obsoleto si el sistema cambia).
- Invertir colores con `filter`/`invert()` o `opacity` sobre toda la pantalla.
- Ignorar el tema en imágenes, mapas, WebViews o gráficos (pueden necesitar variante
  oscura).
- Splash blanco con tema oscuro o status bar con iconos del color incorrecto.
- Usar el mismo `danger` saturado en claro y oscuro sin medir contraste.

## Checklist

- [ ] `ThemeProvider` único en la raíz; preferencia `system|light|dark` persistida.
- [ ] Cambio de tema en caliente sin reinicio; escucha cambios del sistema.
- [ ] Todos los colores salen de roles semánticos; tema oscuro derivado y medido.
- [ ] Status bar, barras Android, splash y app switcher coherentes con el tema.
- [ ] Iconos/splash/assets verificados en claro y oscuro.
- [ ] Ningún `dark` booleano disperso por pantallas ni inversiones automáticas.
- [ ] Contraste por tema medido con script; estados pressed/disabled en render.
