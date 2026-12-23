import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react';
import { useColorScheme } from 'react-native';
import { tokens } from './tokens';

export type ThemePreference = 'system' | 'light' | 'dark';
export type ColorScheme = 'light' | 'dark';

export type ThemeColors = Record<keyof typeof tokens.color, string>;
export type Theme = Omit<typeof tokens, 'color'> & { color: ThemeColors };

const STORAGE_KEY = 'theme.preference';

const darkColor: ThemeColors = {
  background: '#101214',
  surface: '#191C1F',
  ink: '#F2F3F4',
  inkSecondary: '#9AA0A6',
  inkTertiary: '#6B7177',
  border: '#2B2F33',
  fieldBorder: '#737A82',
  accent: '#8AB4F8',
  accentInk: '#0B1220',
  danger: '#F97066',
  success: '#4ADE80',
  warning: '#FBBF24',
  focus: '#8AB4F8',
};

export const darkTokens: Theme = {
  ...tokens,
  color: darkColor,
};

type ThemeState = {
  scheme: ColorScheme;
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
  theme: Theme;
};

const ThemeContext = createContext<ThemeState | null>(null);

export function ThemeProvider({ children }: PropsWithChildren) {
  const system = useColorScheme();
  const [preference, setPreferenceState] = useState<ThemePreference>('system');

  useEffect(() => {
    let cancelled = false;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (cancelled) return;
        if (stored === 'light' || stored === 'dark' || stored === 'system') {
          setPreferenceState(stored);
        }
      })
      .catch(() => {
        /* storage no disponible: se queda en memoria */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const setPreference = useCallback((next: ThemePreference) => {
    setPreferenceState(next);
    void AsyncStorage.setItem(STORAGE_KEY, next).catch(() => {
      /* cosmético: fallo tolerable */
    });
  }, []);

  const scheme: ColorScheme =
    preference === 'system' ? (system ?? 'light') : preference;

  const value = useMemo<ThemeState>(
    () => ({
      scheme,
      preference,
      setPreference,
      theme: scheme === 'dark' ? darkTokens : tokens,
    }),
    [scheme, preference, setPreference],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeState {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme debe usarse dentro de ThemeProvider');
  }
  return context;
}
