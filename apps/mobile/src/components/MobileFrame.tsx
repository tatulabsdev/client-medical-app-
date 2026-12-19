import React from 'react';
import { View, StyleSheet, Platform, useWindowDimensions } from 'react-native';
import { colors } from '../theme';

export function MobileFrame({ children }: { children: React.ReactNode }) {
  const { width, height } = useWindowDimensions();

  if (Platform.OS === 'web' && width > 540) {
    return (
      <View style={styles.outer}>
        <View style={[styles.phone, { maxHeight: Math.min(height - 24, 900) }]}>
          <View style={styles.notch} />
          {children}
        </View>
      </View>
    );
  }
  return <View style={{ flex: 1 }}>{children}</View>;
}

const styles = StyleSheet.create({
  outer: {
    flex: 1,
    backgroundColor: '#E9E4F7',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  phone: {
    width: 430,
    height: '100%',
    backgroundColor: colors.bg,
    borderRadius: 38,
    overflow: 'hidden',
    borderWidth: 8,
    borderColor: '#1F1247',
    shadowColor: '#2D1B69',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.28,
    shadowRadius: 40,
    elevation: 24,
  },
  notch: {
    position: 'absolute',
    top: 8,
    alignSelf: 'center',
    width: 96,
    height: 22,
    borderRadius: 12,
    backgroundColor: '#1F1247',
    zIndex: 99,
  },
});
