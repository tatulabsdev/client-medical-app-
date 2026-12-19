import React, { createContext, useContext, useState } from 'react';
import { AppColors, darkColors, lightColors } from './colors';

type ThemeMode = 'light' | 'dark';
type ThemeCtxType = {
  mode: ThemeMode;
  colors: AppColors;
  isDark: boolean;
  toggle: () => void;
};

const defaultCtx: ThemeCtxType = {
  mode: 'light',
  colors: lightColors,
  isDark: false,
  toggle: () => {},
};

const ThemeCtx = createContext<ThemeCtxType>(defaultCtx);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>('light');
  const colors = mode === 'light' ? lightColors : darkColors;
  return (
    <ThemeCtx.Provider
      value={{
        mode,
        colors,
        isDark: mode === 'dark',
        toggle: () => setMode((m) => (m === 'light' ? 'dark' : 'light')),
      }}
    >
      {children}
    </ThemeCtx.Provider>
  );
}

export const useTheme = () => useContext(ThemeCtx);
