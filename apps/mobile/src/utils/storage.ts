import { Platform } from 'react-native';

// Tiny safe wrapper: localStorage on web, no-op elsewhere.
export const store = {
  get(key: string): string | null {
    try {
      if (Platform.OS === 'web' && typeof localStorage !== 'undefined') return localStorage.getItem(key);
    } catch {}
    return null;
  },
  set(key: string, value: string) {
    try {
      if (Platform.OS === 'web' && typeof localStorage !== 'undefined') localStorage.setItem(key, value);
    } catch {}
  },
};
