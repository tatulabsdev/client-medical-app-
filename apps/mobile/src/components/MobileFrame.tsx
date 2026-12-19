import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../theme';

export function MobileFrame({ children }: { children: React.ReactNode }) {
  const { colors } = useTheme();
  return <View style={{ flex: 1, backgroundColor: colors.bg }}>{children}</View>;
}
