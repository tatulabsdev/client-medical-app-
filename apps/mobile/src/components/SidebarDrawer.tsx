import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../theme';
import { useShell } from '../context/ShellContext';
import { playFeedback } from '../utils/feedback';
import { SidebarContent } from './SidebarContent';
import { Subject } from '../data/mock';

type Props = { onNavigate: (target: string, subject?: Subject) => void };

export function SidebarDrawer({ onNavigate }: Props) {
  const { sidebarOpen, closeSidebar } = useShell();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = Dimensions.get('window');
  const panelW = Math.min(340, Math.round(width * 0.86));
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(progress, {
      toValue: sidebarOpen ? 1 : 0,
      useNativeDriver: true,
      damping: 18,
      stiffness: 180,
    }).start();
  }, [sidebarOpen]);

  const translateX = progress.interpolate({ inputRange: [0, 1], outputRange: [-panelW - 12, 0] });

  return (
    <View pointerEvents={sidebarOpen ? 'auto' : 'none'} style={StyleSheet.absoluteFill}>
      <Animated.View style={[styles.backdrop, { opacity: progress, backgroundColor: colors.overlay }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={() => { playFeedback('tap'); closeSidebar(); }} />
      </Animated.View>

      <Animated.View
        style={[
          styles.panel,
          {
            width: panelW,
            backgroundColor: colors.card,
            borderRightColor: colors.border,
            transform: [{ translateX }],
            paddingTop: insets.top + 14,
            paddingBottom: insets.bottom + 16,
          },
        ]}
      >
        <SidebarContent onNavigate={onNavigate} onClose={closeSidebar} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { ...StyleSheet.absoluteFillObject, zIndex: 80 },
  panel: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    zIndex: 90,
    borderRightWidth: 1,
    paddingHorizontal: 12,
    shadowColor: '#000',
    shadowOffset: { width: 6, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 24,
  },
});
