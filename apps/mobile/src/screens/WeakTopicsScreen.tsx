import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { weakTopics } from '../data/mock';
import { colors, fonts, radius, spacing, shadow } from '../theme';
import { playFeedback } from '../utils/feedback';

type Props = {
  onBack: () => void;
  onProfile: () => void;
  onBuy: () => void;
};

export function WeakTopicsScreen({ onBack, onProfile, onBuy }: Props) {
  return (
    <View style={styles.root}>
      <AppHeader title="Weak Topics" showBack onBack={onBack} onProfile={onProfile} onBuy={onBuy} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 48 }}>
        <View style={styles.hero}>
          <Text style={styles.title}>Auto-detected weak topics</Text>
          <Text style={styles.sub}>Ranked by dislikes, reports, reveals and revisit count.</Text>
        </View>

        <View style={styles.list}>
          {weakTopics.map((w, idx) => (
            <View key={w.id} style={styles.card}>
              <View style={styles.topRow}>
                <View style={styles.rankBadge}><Text style={styles.rankText}>#{idx + 1}</Text></View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.topic}>{w.topic}</Text>
                  <Text style={styles.subject}>{w.subject} · {w.questions} questions</Text>
                </View>
                <Text style={styles.pct}>{w.accuracy}%</Text>
              </View>

              <View style={styles.barOuter}>
                <View style={[styles.barInner, { width: `${w.accuracy}%` }]} />
              </View>

              <TouchableOpacity
                style={styles.drillBtn}
                activeOpacity={0.88}
                onPress={() => playFeedback('tap')}
              >
                <Ionicons name="flash-outline" size={15} color="#fff" />
                <Text style={styles.drillText}>Start focused drill</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  hero: { paddingHorizontal: spacing.lg, paddingTop: spacing.md },
  title: { fontFamily: fonts.headingExtraBold, fontSize: 20, color: colors.purple[900] },
  sub: { fontFamily: fonts.body, fontSize: 12, color: colors.muted, marginTop: 3 },
  list: { paddingHorizontal: spacing.lg, marginTop: spacing.lg },
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadow.card,
  },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  rankBadge: {
    width: 32,
    height: 32,
    borderRadius: radius.full,
    backgroundColor: colors.coral[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankText: { fontFamily: fonts.headingBold, fontSize: 12, color: colors.coral[600] },
  topic: { fontFamily: fonts.headingBold, fontSize: 14, color: colors.navy },
  subject: { fontFamily: fonts.body, fontSize: 11, color: colors.muted, marginTop: 1 },
  pct: { fontFamily: fonts.headingExtraBold, fontSize: 16, color: colors.coral[500] },
  barOuter: { height: 6, borderRadius: radius.full, backgroundColor: colors.purple[50], overflow: 'hidden', marginTop: spacing.md },
  barInner: { height: '100%', backgroundColor: colors.coral[500], borderRadius: radius.full },
  drillBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: spacing.md,
    backgroundColor: colors.purple[500],
    borderRadius: radius.lg,
    paddingVertical: 10,
  },
  drillText: { fontFamily: fonts.headingSemi, fontSize: 12.5, color: '#fff' },
});
