import React, { createContext, useContext, useState } from 'react';
import { useWindowDimensions } from 'react-native';
import { store } from '../utils/storage';
import { AppColors, darkColors, lightColors } from './colors';

type ThemeMode = 'light' | 'dark';
type ThemeCtxType = {
  mode: ThemeMode;
  colors: AppColors;
  isDark: boolean;
  toggle: () => void;
  /** Phones are light-only. Tablets and desktops can switch. */
  canToggle: boolean;
};

const defaultCtx: ThemeCtxType = {
  mode: 'light',
  colors: lightColors,
  isDark: false,
  toggle: () => {},
  canToggle: false,
};

const ThemeCtx = createContext<ThemeCtxType>(defaultCtx);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>(store.get('mbbs.theme') === 'dark' ? 'dark' : 'light');
  const { width } = useWindowDimensions();
  const canToggle = width >= 768;
  const effective: ThemeMode = canToggle ? mode : 'light';
  const colors = effective === 'light' ? lightColors : darkColors;
  return (
    <ThemeCtx.Provider
      value={{
        mode: effective,
        colors,
        isDark: effective === 'dark',
        canToggle,
        toggle: () => setMode((m) => { const n = m === 'light' ? 'dark' : 'light'; store.set('mbbs.theme', n); return n; }),
      }}
    >
      {children}
    </ThemeCtx.Provider>
  );
}

export const useTheme = () => useContext(ThemeCtx);
