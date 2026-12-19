import React from 'react';
import { View, ViewStyle } from 'react-native';

export function Container({
  children,
  maxWidth = 1200,
  style,
}: {
  children: React.ReactNode;
  maxWidth?: number;
  style?: ViewStyle;
}) {
  return <View style={[{ width: '100%', maxWidth, alignSelf: 'center' }, style]}>{children}</View>;
}
