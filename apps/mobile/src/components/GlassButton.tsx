import React, { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { fonts, radius, shadow, useTheme } from '../theme';
import { playFeedback } from '../utils/feedback';

type Variant = 'primary' | 'coral' | 'white' | 'danger' | 'success';

const GRADIENTS: Record<Variant, [string, string, string]> = {
  primary: ['#B39DFF', '#7C3AED', '#5B21B6'],
  coral: ['#FFB59D', '#FB7C5C', '#E8552F'],
  white: ['#FFFFFF', '#F7F3FF', '#E9E2FF'],
  danger: ['#FF9B9B', '#EF4444', '#B91C1C'],
  success: ['#86EFAC', '#16A34A', '#047857'],
};

const TEXT_COLORS: Record<Variant, string> = {
  primary: '#FFFFFF',
  coral: '#FFFFFF',
  white: '#2D1B69',
  danger: '#FFFFFF',
  success: '#FFFFFF',
};

type Props = {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  icon?: keyof typeof Ionicons.glyphMap;
  style?: ViewStyle;
  disabled?: boolean;
  fullWidth?: boolean;
  small?: boolean;
};

export function GlassButton({ label, onPress, variant = 'primary', icon, style, disabled, fullWidth, small }: Props) {
  const { colors, isDark } = useTheme();
  const scale = useRef(new Animated.Value(1)).current;
  const pressIn = () =>
    Animated.spring(scale, { toValue: 0.96, useNativeDriver: true, damping: 14, stiffness: 260 }).start();
  const pressOut = () =>
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, damping: 12, stiffness: 220 }).start();

  const grad = variant === 'white' && isDark ? (['#2A1F4A', '#1E1736', '#161127'] as [string, string, string]) : GRADIENTS[variant];
  const textColor = variant === 'white' && isDark ? colors.text : TEXT_COLORS[variant];

  return (
    <Animated.View style={[{ transform: [{ scale }], opacity: disabled ? 0.5 : 1 }, fullWidth && { width: '100%' }, style]}>
      <Pressable
        style={fullWidth ? { width: '100%' } : undefined}
        onPressIn={pressIn}
        onPressOut={pressOut}
        onPress={() => {
          if (disabled) return;
          playFeedback('tap');
          onPress?.();
        }}
      >
        <LinearGradient
          colors={grad}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.grad, small && styles.gradSmall, fullWidth && { width: '100%' }, { shadowColor: colors.shadow }]}
        >
          <View style={[styles.shine, small && { height: '42%' }, { backgroundColor: variant === 'white' && !isDark ? 'rgba(255,255,255,0.7)' : colors.shine }]} />
          <View style={[styles.innerBorder, small && { borderRadius: radius.md }, { borderColor: variant === 'white' && !isDark ? 'rgba(124,58,237,0.25)' : 'rgba(255,255,255,0.55)' }]} />
          {icon && <Ionicons name={icon} size={small ? 14 : 17} color={textColor} style={{ marginRight: 7 }} />}
          <Text style={[styles.label, small && styles.labelSmall, { color: textColor }]}>{label}</Text>
        </LinearGradient>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  grad: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: radius.lg,
    overflow: 'hidden',
    ...shadow.floating,
  },
  gradSmall: { paddingVertical: 9, paddingHorizontal: 14, borderRadius: radius.md },
  shine: { position: 'absolute', top: 0, left: 0, right: 0, height: '45%' },
  innerBorder: { ...StyleSheet.absoluteFillObject, borderRadius: radius.lg, borderWidth: 1.2 },
  label: { fontFamily: fonts.headingBold, fontSize: 14, letterSpacing: 0.2 },
  labelSmall: { fontSize: 11.5 },
});
