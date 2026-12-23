import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme';

/** App backdrop: soft colour glows so glass surfaces have something to blur. */
export function MobileFrame({ children }: { children: React.ReactNode }) {
  const { colors, isDark } = useTheme();
  const a = isDark ? 'rgba(124,58,237,0.30)' : 'rgba(167,139,250,0.40)';
  const b = isDark ? 'rgba(251,124,92,0.14)' : 'rgba(251,124,92,0.16)';
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, overflow: 'hidden' }}>
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <LinearGradient colors={[a, 'transparent']} style={{ position: 'absolute', top: -140, left: -120, width: 520, height: 520, borderRadius: 260 }} />
        <LinearGradient colors={[b, 'transparent']} style={{ position: 'absolute', top: 260, right: -160, width: 560, height: 560, borderRadius: 280 }} />
        <LinearGradient colors={[a, 'transparent']} style={{ position: 'absolute', bottom: -200, left: '25%', width: 620, height: 620, borderRadius: 310 }} />
      </View>
      {children}
    </View>
  );
}
