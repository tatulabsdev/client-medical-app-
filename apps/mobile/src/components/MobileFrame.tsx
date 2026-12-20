import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme';

export function MobileFrame({ children }: { children: React.ReactNode }) {
  const { colors, isDark } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <LinearGradient
        pointerEvents="none"
        colors={[isDark ? 'rgba(124,58,237,0.22)' : 'rgba(167,139,250,0.28)', 'transparent']}
        style={[StyleSheet.absoluteFill, { height: 420 }]}
      />
      {children}
    </View>
  );
}
