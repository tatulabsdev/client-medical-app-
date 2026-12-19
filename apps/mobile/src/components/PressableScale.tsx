import React, { useRef } from 'react';
import { Animated, Pressable, ViewStyle } from 'react-native';
import { playFeedback } from '../utils/feedback';

export function PressableScale({
  children,
  onPress,
  style,
}: {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle | ViewStyle[];
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const pressIn = () =>
    Animated.spring(scale, { toValue: 0.94, useNativeDriver: true, damping: 14, stiffness: 260 }).start();
  const pressOut = () =>
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, damping: 12, stiffness: 220 }).start();

  return (
    <Animated.View style={[{ transform: [{ scale }] }, style]}>
      <Pressable
        onPressIn={pressIn}
        onPressOut={pressOut}
        onPress={() => {
          playFeedback('tap');
          onPress?.();
        }}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
}
