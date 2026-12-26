# Theme and UI system

The theme is a structural decision, not a filter applied at the end. Define a
single architecture for light, dark and system preference, and derive the system
bars, the splash and the app switcher from the same semantic contract.

## Theme model

- **Three preference states:** `system`, `light`, `dark`. The default is `system`
  unless the mini-brief asks for another.
- The resolved theme (`effectiveScheme = preference === 'system' ? useColorScheme() : preference`)
  is computed in a single `ThemeProvider`; screens don't read `Appearance`
  directly.
- **Persistence:** store only the preference (MMKV/AsyncStorage; it's cosmetic),
  with in-memory fallback if storage fails. Don't store colors or the resolved
  theme.
- **Live switch:** when the preference or the system setting changes, re-render
  with new tokens without restarting the app; listen to
  `useColorScheme()`/`Appearance`.
- **System before brand:** if the user chooses light/dark, respect it; don't force
  the brand theme on top.
- `useReducedMotion` and haptic preferences are independent of the theme: don't
  couple them to the color scheme.

## Theme tokens

- Always use semantic roles (`background`, `surface`, `ink`, `inkSecondary`,
  `inkTertiary`, `border`, `fieldBorder`, `accent`, `accentInk`, `danger`,
  `success`, `warning`, `focus`), never loose hex values per screen.
- The dark theme derives from the same roles; reference:
  [`../presets/nocturno-suave.md`](../presets/nocturno-suave.md). Avoid pure black
  (`#000`) and pure white (`#FFF`) on large surfaces.
- Elevated surfaces in dark: raise luminosity discreetly per level; don't reuse
  the light shadow as the only separation.
- `fieldBorder` keeps ≥3:1 in both themes; `border` remains decorative.
- Measure contrast per theme with `check-contrast.mjs` (or the project's script):
  text 4.5:1, UI and focus 3:1.
- Check success/error/warning states in dark: saturated tones lose contrast on
  dark backgrounds; adjust the role, not the opacity by eye.

## Implementation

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
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
```

- Mount the provider at the root (`app/_layout.tsx`) above navigation and any
  component that reads tokens.
- Use `useTheme().theme.color.*` in styles and shared components;
  typography/spacing/radius values don't change per theme unless the mini-brief
  asks for it.
- You can expose `useTheme()` with `scheme` for platform branches or assets.

Copyable template: [`../assets/theme-provider.tsx`](../assets/theme-provider.tsx).

## System bars and chrome

- **StatusBar:** light/dark `style` according to the theme (`light-content` in
  dark), never white text on a light background; if there is a transparent header,
  compute the contrast against the surface.
- **Android:** configure the navigation bar and the `root background` with
  `expo-system-ui`/`SystemUI` or the project's equivalent; in edge-to-edge control
  the icons and the bar background color.
- **Splash:** the splash background and asset must match the initial theme to
  avoid a white/black flash; `expo-splash-screen` with `preventAutoHideAsync` until
  the first useful frame.
- **App switcher / lock screen:** if the product requires it, cover/blur sensitive
  content when moving to the background (see `seguridad-privacidad.md`).
- **Keyboard:** on iOS/Android don't force an appearance contrary to the theme if
  the system controls it; if you do, verify the contrast of the suggestion bar.
- **Per-theme assets:** icons and splash that must be visible in both themes are
  delivered as variants or with a background/transparency that works in light and
  dark; don't assume a single PNG.

## Dynamic color (Material You) and brand

- Material You (`dynamicColor`/palette system) is **optional**: only if the
  mini-brief asks for it and the project supports it; it doesn't replace the
  semantic roles.
- If enabled, derive `accent`/`accentInk` from the dynamic color and measure
  contrast again; don't leave `accentInk` fixed.
- The brand may impose a palette; the dark theme must have a reviewed brand
  version, not an automatic inversion.

## What to avoid

- Duplicating `if (dark)` per screen or per component instead of using tokens.
- Storing the resolved theme in storage (it becomes stale if the system changes).
- Inverting colors with `filter`/`invert()` or `opacity` over the whole screen.
- Ignoring the theme in images, maps, WebViews or charts (they may need a dark
  variant).
- White splash with a dark theme or a status bar with the wrong icon color.
- Using the same saturated `danger` in light and dark without measuring contrast.

## Checklist

- [ ] Single `ThemeProvider` at the root; `system|light|dark` preference persisted.
- [ ] Live theme change without restart; listen to system changes.
- [ ] All colors come from semantic roles; dark theme derived and measured.
- [ ] Status bar, Android bars, splash and app switcher consistent with the theme.
- [ ] Icons/splash/assets verified in light and dark.
- [ ] No `dark` boolean scattered across screens and no automatic inversions.
- [ ] Contrast per theme measured with a script; pressed/disabled states rendered.
