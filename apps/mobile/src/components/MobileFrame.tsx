import React from 'react';
import { View, StyleSheet, useWindowDimensions } from 'react-native';
import { useTheme } from '../theme';

export function MobileFrame({ children }: { children: React.ReactNode }) {
  const { width } = useWindowDimensions();
  const { colors, isDark } = useTheme();
  const constrained = width > 600;

  return (
    <View style={[styles.outer, { backgroundColor: constrained ? (isDark ? '#07050F' : '#EDE7FB') : colors.bg }]}>
      <View
        style={[
          styles.inner,
          {
            backgroundColor: colors.bg,
            width: constrained ? 480 : '100%',
            borderColor: colors.border,
            borderLeftWidth: constrained ? 1 : 0,
            borderRightWidth: constrained ? 1 : 0,
          },
        ]}
      >
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: { flex: 1, alignItems: 'center' },
  inner: { flex: 1, overflow: 'hidden' },
});
