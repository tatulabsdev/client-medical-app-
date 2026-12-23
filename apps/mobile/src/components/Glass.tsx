import React from 'react';
import { Platform, StyleProp, View, ViewStyle } from 'react-native';
import { useTheme, radius } from '../theme';

/**
 * Frosted-glass surface. On web it blurs whatever is behind it; on native it falls back
 * to the translucent colour (still looks glassy over the ambient glow).
 */
export function Glass({
  children, style, strong = false, rounded = radius.xl, border = true,
}: { children?: React.ReactNode; style?: StyleProp<ViewStyle>; strong?: boolean; rounded?: number; border?: boolean }) {
  const { colors, isDark } = useTheme();
  const web: any = Platform.OS === 'web'
    ? { backdropFilter: `blur(${strong ? 26 : 18}px) saturate(170%)`, WebkitBackdropFilter: `blur(${strong ? 26 : 18}px) saturate(170%)` }
    : null;
  return (
    <View
      style={[
        {
          backgroundColor: strong ? colors.tabBarBg : colors.glassBg,
          borderRadius: rounded,
          borderWidth: border ? 1 : 0,
          borderColor: colors.glassBorder,
          shadowColor: colors.shadow,
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: isDark ? 0.35 : 0.12,
          shadowRadius: 24,
          elevation: 6,
        },
        web,
        style,
      ]}
    >
      {children}
    </View>
  );
}
