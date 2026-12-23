import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, fonts } from '../theme';
import { Question } from '../data/mock';
import { useData } from '../context/DataContext';
import { BOOKMARK_META } from '../data/bookmarks';
import { Glass } from './Glass';
import { Reveal } from './Reveal';

export function QuestionCard({ item, index, onPress }: { item: Question; index: number; onPress: () => void }) {
  const { colors } = useTheme();
  const { progress, bookmarkOf } = useData();
  const st = progress[item.id];
  const bm = bookmarkOf(item.id);
  return (
    <Reveal delay={Math.min(index, 8) * 45}>
      <TouchableOpacity activeOpacity={0.9} onPress={onPress} style={{ marginBottom: 12 }}>
        <Glass rounded={20} style={styles.card}>
          <View style={styles.topRow}>
            <Text style={[styles.qNo, { color: colors.navy }]}>Q{index + 1}</Text>
            <View style={[styles.badge, { backgroundColor: colors.coral[100] }]}><Text style={[styles.badgeText, { color: colors.coral[600] }]}>{item.code}</Text></View>
            {item.isFree && <View style={[styles.free, { backgroundColor: colors.success + '22' }]}><Text style={[styles.freeText, { color: colors.success }]}>FREE</Text></View>}
            <View style={{ flex: 1 }} />
            {bm && <Ionicons name={BOOKMARK_META[bm].icon as any} size={16} color={BOOKMARK_META[bm].color} />}
            {st === 'completed' ? <Ionicons name="checkmark-circle" size={20} color={colors.success} /> : st === 'started' ? <Ionicons name="ellipse-outline" size={18} color={colors.warning} /> : null}
          </View>
          <Text style={[styles.title, { color: colors.navy }]}>{item.diagramName}</Text>
          <Text style={[styles.points, { color: colors.muted }]} numberOfLines={2}>{item.keyPoints}</Text>
        </Glass>
      </TouchableOpacity>
    </Reveal>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16 },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  qNo: { fontFamily: fonts.headingExtraBold, fontSize: 15 },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  badgeText: { fontFamily: fonts.bodyBold, fontSize: 10 },
  free: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 99 },
  freeText: { fontFamily: fonts.bodyBold, fontSize: 10 },
  title: { fontFamily: fonts.headingBold, fontSize: 15 },
  points: { fontFamily: fonts.body, fontSize: 12.5, marginTop: 4, lineHeight: 18 },
});
