import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { GlassButton } from '../components/GlassButton';
import { weakTopics } from '../data/mock';
import { useTheme, fonts, radius, spacing } from '../theme';
import { Container } from '../components/Container';

type Props = { onBack: () => void; onProfile: () => void; onBuy: () => void };

export function WeakTopicsScreen({ onBack, onProfile, onBuy }: Props) {
  const { colors } = useTheme();
  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <AppHeader title="Weak Topics" showBack onBack={onBack} onProfile={onProfile} onBuy={onBuy} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 50 }}>
<Container maxWidth={820}>
        <View style={styles.hero}>
          <Text style={[styles.title, { color: colors.navy }]}>Auto-detected weak topics</Text>
          <Text style={[styles.sub, { color: colors.muted }]}>Ranked by dislikes, reports, reveals and revisit count.</Text>
        </View>
        <View style={styles.list}>
          {weakTopics.map((w, idx) => (
            <View key={w.id} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
              <View style={styles.topRow}>
                <View style={[styles.rankBadge, { backgroundColor: colors.coral[100] }]}><Text style={[styles.rankText, { color: colors.coral[600] }]}>#{idx + 1}</Text></View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.topic, { color: colors.navy }]}>{w.topic}</Text>
                  <Text style={[styles.subject, { color: colors.muted }]}>{w.subject} · {w.questions} questions</Text>
                </View>
                <Text style={[styles.pct, { color: colors.coral[500] }]}>{w.accuracy}%</Text>
              </View>
              <View style={[styles.barOuter, { backgroundColor: colors.cardAlt }]}>
                <View style={[styles.barInner, { width: `${w.accuracy}%`, backgroundColor: colors.coral[500] }]} />
              </View>
              <GlassButton label="Start focused drill" icon="flash-outline" variant="primary" fullWidth onPress={() => {}} style={{ marginTop: spacing.md }} />
            </View>
          ))}
        </View>
      </ScrollView>
        </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  hero: { paddingHorizontal: spacing.lg, paddingTop: spacing.md },
  title: { fontFamily: fonts.headingExtraBold, fontSize: 20 },
  sub: { fontFamily: fonts.body, fontSize: 12, marginTop: 3 },
  list: { paddingHorizontal: spacing.lg, marginTop: spacing.lg },
  card: { borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 4 },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  rankBadge: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  rankText: { fontFamily: fonts.headingBold, fontSize: 12 },
  topic: { fontFamily: fonts.headingBold, fontSize: 14 },
  subject: { fontFamily: fonts.body, fontSize: 11, marginTop: 1 },
  pct: { fontFamily: fonts.headingExtraBold, fontSize: 16 },
  barOuter: { height: 6, borderRadius: radius.full, overflow: 'hidden', marginTop: spacing.md },
  barInner: { height: '100%', borderRadius: radius.full },
});
