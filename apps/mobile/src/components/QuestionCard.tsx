import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, radius, spacing, shadow } from '../theme';
import { Question } from '../data/mock';

export function QuestionCard({ item, index, onPress }: { item: Question; index: number; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.88} onPress={onPress}>
      <View style={styles.topRow}>
        <Text style={styles.qNo}>Q{index + 1}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>ID: {item.code}</Text>
        </View>
        {item.isFree && (
          <View style={styles.freeBadge}>
            <Text style={styles.freeText}>FREE</Text>
          </View>
        )}
      </View>
      <Text style={styles.diagramName}>{item.diagramName}</Text>
      <Text style={styles.keyPoints} numberOfLines={2}>{item.keyPoints}</Text>
      <View style={styles.footer}>
        <Text style={styles.categoryLabel}>{item.categoryName}</Text>
        <Ionicons name="chevron-forward" size={16} color={colors.purple[500]} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadow.card,
  },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  qNo: { fontFamily: fonts.headingExtraBold, fontSize: 16, color: colors.purple[900] },
  badge: {
    backgroundColor: colors.coral[200],
    paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.full,
  },
  badgeText: { fontFamily: fonts.headingSemi, fontSize: 10, color: colors.coral[600] },
  freeBadge: {
    backgroundColor: colors.success + '20',
    paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.full,
    marginLeft: 'auto',
  },
  freeText: { fontFamily: fonts.headingBold, fontSize: 10, color: '#059669' },
  diagramName: { fontFamily: fonts.headingBold, fontSize: 15, color: colors.navy, marginBottom: 4 },
  keyPoints: { fontFamily: fonts.body, fontSize: 12, color: colors.muted, lineHeight: 18, marginBottom: 10 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  categoryLabel: { fontFamily: fonts.headingSemi, fontSize: 11, color: colors.purple[500] },
});
