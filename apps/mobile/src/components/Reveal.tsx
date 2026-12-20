import React, { useEffect, useRef } from 'react';
import { Animated, ViewStyle } from 'react-native';

/** Fade + rise on mount. Use `delay` to stagger sections. */
export function Reveal({ children, delay = 0, style }: { children: React.ReactNode; delay?: number; style?: ViewStyle }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(v, { toValue: 1, duration: 480, delay, useNativeDriver: true }).start();
  }, []);
  return (
    <Animated.View
      style={[
        { opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [16, 0] }) }] },
        style,
      ]}
    >
      {children}
    </Animated.View>
  );
}
