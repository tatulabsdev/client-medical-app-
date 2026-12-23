import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, fonts, radius } from '../theme';
import { playFeedback } from '../utils/feedback';
import { useResponsive } from '../utils/useResponsive';
import { useShell } from '../context/ShellContext';

const TABS = [
  { key: 'home', label: 'Home', icon: 'home-outline' as const, activeIcon: 'home' as const },
  { key: 'subjects', label: 'Subjects', icon: 'library-outline' as const, activeIcon: 'library' as const },
  { key: 'community', label: 'Community', icon: 'people-outline' as const, activeIcon: 'people' as const },
  { key: 'analytics', label: 'Analytics', icon: 'stats-chart-outline' as const, activeIcon: 'stats-chart' as const },
];

export function BottomNav({ active, onChange }: { active: string; onChange: (key: string) => void }) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { isDesktop } = useResponsive();
  const { focusMode } = useShell();
  // Desktop uses the sidebar; focus mode hides all chrome.
  if (isDesktop || focusMode) return null;

  return (
    <View pointerEvents="box-none" style={[styles.outer, { bottom: Math.max(insets.bottom, 12) }]}>
      <View
        style={[
          styles.bar,
          {
            backgroundColor: colors.tabBarBg,
            borderColor: colors.glassBorder,
            shadowColor: colors.shadow,
            maxWidth: 560,
            ...(Platform.OS === 'web' ? ({ backdropFilter: 'blur(22px) saturate(170%)', WebkitBackdropFilter: 'blur(22px) saturate(170%)' } as any) : null),
          },
        ]}
      >
        {TABS.map((tab) => {
          const isActive = tab.key === active;
          return (
            <TouchableOpacity
              key={tab.key}
              style={styles.tab}
              activeOpacity={0.82}
              onPress={() => { playFeedback('tap'); onChange(tab.key); }}
            >
              {isActive ? (
                <LinearGradient
                  colors={['#B39DFF', '#7C3AED', '#5B21B6']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[styles.activePill, { shadowColor: colors.shadow }]}
                >
                  <View style={styles.pillShine} />
                  <View style={styles.pillBorder} />
                  <Ionicons name={tab.activeIcon} size={18} color="#FFFFFF" />
                </LinearGradient>
              ) : (
                <View style={styles.inactivePill}>
                  <Ionicons name={tab.icon} size={18} color={colors.muted} />
                </View>
              )}
              <Text style={[styles.label, { color: isActive ? colors.purple[700] : colors.muted }, isActive && styles.labelActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: { position: 'absolute', left: 0, right: 0, paddingHorizontal: 12, alignItems: 'center' },
  bar: {
    flexDirection: 'row',
    borderRadius: 24,
    paddingVertical: 7,
    paddingHorizontal: 6,
    borderWidth: 1,
    width: '100%',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.22,
    shadowRadius: 24,
    elevation: 18,
  },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3 },
  activePill: {
    width: 46,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 10,
  },
  pillShine: { position: 'absolute', top: 0, left: 0, right: 0, height: '48%', backgroundColor: 'rgba(255,255,255,0.28)' },
  pillBorder: { ...StyleSheet.absoluteFill, borderRadius: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.55)' },
  inactivePill: { width: 46, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  label: { fontFamily: fonts.headingSemi, fontSize: 10.5 },
  labelActive: { fontFamily: fonts.headingExtraBold },
});
