import React, { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { fonts, radius, shadow } from '../theme';
import { playFeedback } from '../utils/feedback';

type Variant = 'primary' | 'coral' | 'white' | 'danger' | 'success';

const GRADIENTS: Record<Variant, [string, string, string]> = {
  primary: ['#A78BFA', '#7C3AED', '#5B21B6'],
  coral: ['#FDBA9B', '#FB7C5C', '#E8552F'],
  white: ['#FFFFFF', '#F7F3FF', '#E9E2FF'],
  danger: ['#FF9292', '#F25C5C', '#C93A3A'],
  success: ['#6EE7B7', '#22C55E', '#047857'],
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
  const scale = useRef(new Animated.Value(1)).current;
  const pressIn = () =>
    Animated.spring(scale, { toValue: 0.96, useNativeDriver: true, damping: 14, stiffness: 260 }).start();
  const pressOut = () =>
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, damping: 12, stiffness: 220 }).start();

  const grad = GRADIENTS[variant];
  const textColor = TEXT_COLORS[variant];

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
          style={[styles.grad, small && styles.gradSmall, fullWidth && { width: '100%' }]}
        >
          <View style={[styles.shine, small && { height: '42%' }]} />
          <View style={[styles.innerBorder, small && { borderRadius: radius.md }]} />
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
  gradSmall: {
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: radius.md,
  },
  shine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '45%',
    backgroundColor: 'rgba(255,255,255,0.22)',
  },
  innerBorder: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: radius.lg,
    borderWidth: 1.2,
    borderColor: 'rgba(255,255,255,0.45)',
  },
  label: { fontFamily: fonts.headingBold, fontSize: 14, letterSpacing: 0.2 },
  labelSmall: { fontSize: 11.5 },
});
