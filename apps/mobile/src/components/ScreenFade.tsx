import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet } from 'react-native';

export function ScreenFade({ children, screenKey }: { children: React.ReactNode; screenKey: string }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translate = useRef(new Animated.Value(10)).current;

  useEffect(() => {
    opacity.setValue(0);
    translate.setValue(10);
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 220, useNativeDriver: true }),
      Animated.timing(translate, { toValue: 0, duration: 240, useNativeDriver: true }),
    ]).start();
  }, [screenKey]);

  return (
    <Animated.View style={[styles.wrap, { opacity, transform: [{ translateY: translate }] }]}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({ wrap: { flex: 1 } });
