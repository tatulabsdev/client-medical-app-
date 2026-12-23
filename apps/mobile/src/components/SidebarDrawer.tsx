import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, Platform, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../theme';
import { useShell } from '../context/ShellContext';
import { playFeedback } from '../utils/feedback';
import { SidebarContent } from './SidebarContent';
import { Subject } from '../data/mock';

type Props = { onNavigate: (target: string, subject?: Subject) => void; activeKey?: string };

/** Phone / tablet drawer. Slides in from the left and auto-closes after any navigation. */
export function SidebarDrawer({ onNavigate, activeKey }: Props) {
  const { drawerOpen, closeDrawer } = useShell();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = Dimensions.get('window');
  const panelW = Math.min(330, Math.round(width * 0.86));
  const p = useRef(new Animated.Value(0)).current;

  // Fully unmount when closed so nothing off-screen can take focus or scroll the page.
  const [mounted, setMounted] = useState(drawerOpen);
  useEffect(() => {
    if (drawerOpen) setMounted(true);
    Animated.spring(p, { toValue: drawerOpen ? 1 : 0, useNativeDriver: true, damping: 20, stiffness: 190 }).start();
    if (!drawerOpen) { const t = setTimeout(() => setMounted(false), 320); return () => clearTimeout(t); }
  }, [drawerOpen]);
  if (!mounted) return null;

  return (
    <View pointerEvents={drawerOpen ? 'auto' : 'none'} style={[StyleSheet.absoluteFill, { zIndex: 90 }]}>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: p, backgroundColor: colors.overlay }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={() => { playFeedback('tap'); closeDrawer(); }} />
      </Animated.View>
      <Animated.View
        style={[
          styles.panel,
          {
            width: panelW, backgroundColor: colors.tabBarBg, borderRightColor: colors.glassBorder,
            ...(Platform.OS === 'web' ? ({ backdropFilter: 'blur(24px) saturate(170%)', WebkitBackdropFilter: 'blur(24px) saturate(170%)' } as any) : null),
            paddingTop: insets.top + 14, paddingBottom: insets.bottom + 12,
            transform: [{ translateX: p.interpolate({ inputRange: [0, 1], outputRange: [-panelW - 20, 0] }) }],
          },
        ]}
      >
        <SidebarContent
          activeKey={activeKey}
          onClose={closeDrawer}
          onNavigate={(t, s) => { closeDrawer(); onNavigate(t, s); }}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    position: 'absolute', left: 0, top: 0, bottom: 0, borderRightWidth: 1, paddingHorizontal: 12,
    shadowColor: '#000', shadowOffset: { width: 8, height: 0 }, shadowOpacity: 0.25, shadowRadius: 24, elevation: 24,
  },
});
