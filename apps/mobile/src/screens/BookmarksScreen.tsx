import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { AppHeader } from '../components/AppHeader';
import { QuestionCard } from '../components/QuestionCard';
import { bookmarkedQuestions, Question } from '../data/mock';
import { useTheme, fonts, radius, spacing } from '../theme';
import { Container } from '../components/Container';
import { playFeedback } from '../utils/feedback';

type Props = { onBack: () => void; onOpenQuestion: (q: Question) => void; onProfile: () => void; onBuy: () => void };

export function BookmarksScreen({ onBack, onOpenQuestion, onProfile, onBuy }: Props) {
  const { colors } = useTheme();
  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <AppHeader title="Bookmarks" showBack onBack={onBack} onProfile={onProfile} onBuy={onBuy} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 50 }}>
<Container maxWidth={820}>
        <View style={styles.hero}>
          <Text style={[styles.title, { color: colors.navy }]}>Saved practical questions</Text>
          <Text style={[styles.sub, { color: colors.muted }]}>Your bookmarked spotters, OSCE stations and diagrams.</Text>
        </View>
        <View style={styles.chips}>
          <View style={[styles.chip, { backgroundColor: colors.purple[500], borderColor: colors.purple[500] }]}><Text style={styles.chipActiveText}>All ({bookmarkedQuestions.length})</Text></View>
          <View style={[styles.chip, { backgroundColor: colors.card, borderColor: colors.border }]}><Text style={[styles.chipText, { color: colors.navy }]}>Spotters</Text></View>
          <View style={[styles.chip, { backgroundColor: colors.card, borderColor: colors.border }]}><Text style={[styles.chipText, { color: colors.navy }]}>OSCE</Text></View>
          <View style={[styles.chip, { backgroundColor: colors.card, borderColor: colors.border }]}><Text style={[styles.chipText, { color: colors.navy }]}>Instruments</Text></View>
        </View>
        <View style={styles.list}>
          {bookmarkedQuestions.map((q, i) => (
            <QuestionCard key={q.id} item={q} index={i} onPress={() => { playFeedback('tap'); onOpenQuestion(q); }} />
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
  chips: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.lg, marginVertical: spacing.lg },
  chip: { paddingHorizontal: spacing.md, paddingVertical: 7, borderRadius: radius.full, borderWidth: 1 },
  chipText: { fontFamily: fonts.headingSemi, fontSize: 11 },
  chipActiveText: { fontFamily: fonts.headingSemi, fontSize: 11, color: '#fff' },
  list: { paddingHorizontal: spacing.lg },
});
