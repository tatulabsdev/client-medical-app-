import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, fonts, radius, spacing } from '../theme';
import { Question } from '../data/mock';

export function QuestionCard({ item, index, onPress }: { item: Question; index: number; onPress: () => void }) {
  const { colors } = useTheme();
  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}
      activeOpacity={0.9}
      onPress={onPress}
    >
      <View style={styles.topRow}>
        <Text style={[styles.qNo, { color: colors.navy }]}>Q{index + 1}</Text>
        <View style={[styles.badge, { backgroundColor: colors.coral[200] }]}>
          <Text style={[styles.badgeText, { color: colors.coral[600] }]}>ID: {item.code}</Text>
        </View>
        {item.isFree && (
          <View style={[styles.freeBadge, { backgroundColor: colors.success + '22' }]}>
            <Text style={[styles.freeText, { color: colors.success }]}>FREE</Text>
          </View>
        )}
      </View>
      <Text style={[styles.diagramName, { color: colors.navy }]}>{item.diagramName}</Text>
      <Text style={[styles.keyPoints, { color: colors.muted }]} numberOfLines={2}>{item.keyPoints}</Text>
      <View style={styles.footer}>
        <Text style={[styles.categoryLabel, { color: colors.purple[600] }]}>{item.categoryName}</Text>
        <Ionicons name="chevron-forward" size={16} color={colors.purple[500]} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.12, shadowRadius: 14, elevation: 4 },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  qNo: { fontFamily: fonts.headingExtraBold, fontSize: 16 },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.full },
  badgeText: { fontFamily: fonts.headingBold, fontSize: 10 },
  freeBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.full, marginLeft: 'auto' },
  freeText: { fontFamily: fonts.headingBold, fontSize: 10 },
  diagramName: { fontFamily: fonts.headingBold, fontSize: 15, marginBottom: 4 },
  keyPoints: { fontFamily: fonts.body, fontSize: 12.5, lineHeight: 18, marginBottom: 10 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  categoryLabel: { fontFamily: fonts.headingSemi, fontSize: 11 },
});
