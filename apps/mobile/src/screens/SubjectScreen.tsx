import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { QuestionCard } from '../components/QuestionCard';
import { sampleQuestions, Subject, Question } from '../data/mock';
import { colors, fonts, radius, spacing, shadow } from '../theme';
import { playFeedback } from '../utils/feedback';

type Props = {
  subject: Subject;
  onBack: () => void;
  onOpenQuestion: (q: Question) => void;
  onProfile: () => void;
  onBuy: () => void;
};

export function SubjectScreen({ subject, onBack, onOpenQuestion, onProfile, onBuy }: Props) {
  const [activeCategory, setActiveCategory] = useState(subject.categories[0]?.name ?? 'Spotter');
  const [search, setSearch] = useState('');

  const questions = useMemo(() => {
    const filtered = sampleQuestions.filter((q) => {
      const matchSearch =
        !search.trim() ||
        q.diagramName.toLowerCase().includes(search.toLowerCase()) ||
        q.code.toLowerCase().includes(search.toLowerCase()) ||
        q.keyPoints.toLowerCase().includes(search.toLowerCase());
      return matchSearch;
    });
    return filtered.length ? filtered : sampleQuestions;
  }, [search]);

  const pct = Math.round((subject.completed / subject.topics) * 100);

  return (
    <View style={styles.root}>
      <AppHeader title={subject.name} showBack onBack={onBack} onProfile={onProfile} onBuy={onBuy} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 48 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catRow}>
          {subject.categories.map((c) => {
            const active = c.name === activeCategory;
            return (
              <TouchableOpacity
                key={c.id}
                style={[styles.catPill, active && { backgroundColor: subject.accent, borderColor: subject.accent }]}
                onPress={() => {
                  playFeedback('tap');
                  setActiveCategory(c.name);
                }}
                activeOpacity={0.85}
              >
                <Text style={[styles.catText, active && styles.catTextActive]}>{c.name}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.progressWrap}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>{activeCategory}</Text>
            <Text style={[styles.progressPct, { color: subject.accent }]}>{pct}% complete</Text>
          </View>
          <View style={styles.progressOuter}>
            <View style={[styles.progressInner, { width: `${pct}%`, backgroundColor: subject.accent }]} />
          </View>
        </View>

        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <Ionicons name="search-outline" size={18} color={colors.muted} />
            <TextInput
              placeholder="Search questions, codes, key points..."
              placeholderTextColor={colors.muted}
              style={styles.searchInput}
              value={search}
              onChangeText={setSearch}
            />
          </View>
          <TouchableOpacity style={styles.filterBtn} activeOpacity={0.8}>
            <Ionicons name="options-outline" size={20} color={colors.navy} />
          </TouchableOpacity>
        </View>

        <View style={styles.list}>
          {questions.map((q, i) => (
            <QuestionCard
              key={q.id}
              item={{ ...q, categoryName: activeCategory }}
              index={i}
              onPress={() => onOpenQuestion(q)}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  catRow: { paddingHorizontal: spacing.lg, paddingVertical: spacing.lg, gap: spacing.sm },
  catPill: {
    paddingHorizontal: spacing.lg,
    paddingVertical: 9,
    backgroundColor: colors.white,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  catText: { fontFamily: fonts.headingSemi, fontSize: 12, color: colors.navy },
  catTextActive: { color: colors.white },
  progressWrap: {
    marginHorizontal: spacing.lg,
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.lg,
    ...shadow.card,
  },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.sm },
  progressTitle: { fontFamily: fonts.headingBold, fontSize: 14, color: colors.purple[900] },
  progressPct: { fontFamily: fonts.headingSemi, fontSize: 12 },
  progressOuter: { height: 7, borderRadius: radius.full, backgroundColor: colors.purple[50], overflow: 'hidden' },
  progressInner: { height: '100%', borderRadius: radius.full },
  searchRow: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.lg, marginTop: spacing.lg },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    height: 46,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: { flex: 1, fontFamily: fonts.body, fontSize: 13, color: colors.navy },
  filterBtn: {
    width: 46,
    height: 46,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  list: { paddingHorizontal: spacing.lg, marginTop: spacing.lg },
});
