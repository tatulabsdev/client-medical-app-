import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, fonts, radius, spacing, shadow } from '../theme';

const TABS = ['Spotters', 'OSCE', 'Instruments'];

export function CategoryTabs({ active = 'Spotters', onPress }: { active?: string; onPress?: (t: string) => void }) {
  return (
    <View style={styles.wrap}>
      {TABS.map((tab) => {
        const isActive = tab === active;
        return (
          <TouchableOpacity
            key={tab}
            onPress={() => onPress?.(tab)}
            style={[styles.tab, isActive && styles.tabActive]}
            activeOpacity={0.85}
          >
            <Text style={[styles.tabText, isActive && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    marginHorizontal: spacing.lg,
    backgroundColor: colors.white,
    padding: 5,
    borderRadius: radius.full,
    ...shadow.card,
  },
  tab: { flex: 1, paddingVertical: 11, alignItems: 'center', borderRadius: radius.full },
  tabActive: { backgroundColor: colors.purple[500] },
  tabText: { fontFamily: fonts.headingSemi, fontSize: 13, color: colors.navy },
  tabTextActive: { color: colors.white },
});
