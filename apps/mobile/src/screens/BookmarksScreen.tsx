import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { QuestionCard } from '../components/QuestionCard';
import { bookmarkedQuestions, Question } from '../data/mock';
import { colors, fonts, radius, spacing, shadow } from '../theme';
import { playFeedback } from '../utils/feedback';

type Props = {
  onBack: () => void;
  onOpenQuestion: (q: Question) => void;
  onProfile: () => void;
  onBuy: () => void;
};

export function BookmarksScreen({ onBack, onOpenQuestion, onProfile, onBuy }: Props) {
  return (
    <View style={styles.root}>
      <AppHeader title="Bookmarks" showBack onBack={onBack} onProfile={onProfile} onBuy={onBuy} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 48 }}>
        <View style={styles.hero}>
          <Text style={styles.title}>Saved practical questions</Text>
          <Text style={styles.sub}>Your bookmarked spotters, OSCE stations and diagrams.</Text>
        </View>

        <View style={styles.chips}>
          <View style={[styles.chip, styles.chipActive]}>
            <Text style={styles.chipActiveText}>All ({bookmarkedQuestions.length})</Text>
          </View>
          <View style={styles.chip}><Text style={styles.chipText}>Spotters</Text></View>
          <View style={styles.chip}><Text style={styles.chipText}>OSCE</Text></View>
          <View style={styles.chip}><Text style={styles.chipText}>Instruments</Text></View>
        </View>

        <View style={styles.list}>
          {bookmarkedQuestions.map((q, i) => (
            <QuestionCard
              key={q.id}
              item={q}
              index={i}
              onPress={() => {
                playFeedback('tap');
                onOpenQuestion(q);
              }}
            />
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
  chips: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.lg, marginVertical: spacing.lg },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
    backgroundColor: colors.white,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: { backgroundColor: colors.purple[500], borderColor: colors.purple[500] },
  chipText: { fontFamily: fonts.headingSemi, fontSize: 11, color: colors.navy },
  chipActiveText: { fontFamily: fonts.headingSemi, fontSize: 11, color: '#fff' },
  list: { paddingHorizontal: spacing.lg },
});
