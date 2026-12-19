import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, radius, spacing, shadow } from '../theme';

const TABS = [
  { key: 'home', label: 'Home', icon: 'home' as const },
  { key: 'community', label: 'Community', icon: 'people' as const },
  { key: 'analytics', label: 'Analytics', icon: 'stats-chart' as const },
  { key: 'profile', label: 'Profile', icon: 'person' as const },
];

export function BottomNav({ active = 'home', onChange }: { active?: string; onChange?: (k: string) => void }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.wrap, { paddingBottom: Math.max(insets.bottom, spacing.sm) }]}>
      {TABS.map((tab) => {
        const isActive = tab.key === active;
        return (
          <TouchableOpacity key={tab.key} style={styles.tab} activeOpacity={0.7} onPress={() => onChange?.(tab.key)}>
            <View style={[styles.iconWrap, isActive && styles.iconWrapActive]}>
              <Ionicons name={tab.icon} size={20} color={isActive ? colors.white : colors.muted} />
            </View>
            <Text style={[styles.label, isActive && styles.labelActive]}>{tab.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute', left: 0, right: 0, bottom: 0,
    flexDirection: 'row',
    backgroundColor: colors.white,
    paddingTop: spacing.sm,
    paddingHorizontal: spacing.md,
    borderTopWidth: 1, borderTopColor: colors.border,
    ...shadow.floating,
  },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 6, gap: 3 },
  iconWrap: {
    width: 40, height: 32, alignItems: 'center', justifyContent: 'center',
    borderRadius: radius.full,
  },
  iconWrapActive: { backgroundColor: colors.purple[500] },
  label: { fontFamily: fonts.bodyMedium, fontSize: 10, color: colors.muted },
  labelActive: { color: colors.purple[700], fontFamily: fonts.headingSemi },
});
