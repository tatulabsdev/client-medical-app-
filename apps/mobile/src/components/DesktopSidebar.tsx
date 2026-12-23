import React, { useEffect, useRef, useState } from 'react';
import { Animated, Platform, Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';
import { SidebarContent } from './SidebarContent';
import { Subject } from '../data/mock';
import { useShell } from '../context/ShellContext';

const COLLAPSED = 78;
const EXPANDED = 292;

type Props = { onNavigate: (target: string, subject?: Subject) => void; activeKey?: string };

/**
 * Desktop rail. Collapsed to icons by default; slides open over the page when the
 * mouse enters and closes again when it leaves. Pin it to keep it open.
 */
export function DesktopSidebar({ onNavigate, activeKey }: Props) {
  const { colors } = useTheme();
  const { sidebarPinned, setSidebarPinned } = useShell();
  const [hover, setHover] = useState(false);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const open = sidebarPinned || hover;
  const w = useRef(new Animated.Value(open ? EXPANDED : COLLAPSED)).current;

  useEffect(() => {
    Animated.spring(w, { toValue: open ? EXPANDED : COLLAPSED, useNativeDriver: false, damping: 22, stiffness: 210, mass: 0.9 }).start();
  }, [open]);

  const enter = () => { if (leaveTimer.current) clearTimeout(leaveTimer.current); setHover(true); };
  const leave = () => { leaveTimer.current = setTimeout(() => setHover(false), 160); };

  return (
    // The slot keeps layout width stable so content doesn't jump while hover-expanding.
    <View style={{ width: sidebarPinned ? EXPANDED : COLLAPSED, zIndex: 40 }}>
      <Pressable onHoverIn={enter} onHoverOut={leave} style={[{ flex: 1, cursor: 'default' } as any]}>
        <Animated.View
          style={[
            styles.panel,
            {
              width: w,
              backgroundColor: colors.tabBarBg,
              borderRightColor: colors.glassBorder,
              ...(Platform.OS === 'web' ? ({ backdropFilter: 'blur(24px) saturate(170%)', WebkitBackdropFilter: 'blur(24px) saturate(170%)' } as any) : null),
              shadowColor: colors.shadow,
              shadowOpacity: open && !sidebarPinned ? 0.22 : 0,
            },
          ]}
        >
          <SidebarContent
            collapsed={!open}
            activeKey={activeKey}
            pinned={sidebarPinned}
            onTogglePin={() => setSidebarPinned(!sidebarPinned)}
            onNavigate={(t, s) => { if (!sidebarPinned) setHover(false); onNavigate(t, s); }}
          />
        </Animated.View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    position: 'absolute', left: 0, top: 0, bottom: 0,
    borderRightWidth: 1, paddingHorizontal: 12, paddingTop: 18, paddingBottom: 14,
    shadowOffset: { width: 10, height: 0 }, shadowRadius: 30, overflow: 'hidden',
  },
});
