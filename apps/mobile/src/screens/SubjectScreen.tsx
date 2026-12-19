import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { QuestionCard } from '../components/QuestionCard';
import { sampleQuestions, Subject, Question } from '../data/mock';
import { useTheme, fonts, radius, spacing } from '../theme';
import { Container } from '../components/Container';
import { playFeedback } from '../utils/feedback';

type Props = {
  subject: Subject;
  onBack: () => void;
  onOpenQuestion: (q: Question) => void;
  onProfile: () => void;
  onBuy: () => void;
};

export function SubjectScreen({ subject, onBack, onOpenQuestion, onProfile, onBuy }: Props) {
  const { colors } = useTheme();
  const [activeCategory, setActiveCategory] = useState(subject.categories[0]?.name ?? 'Spotter');
  const [search, setSearch] = useState('');

  const questions = useMemo(() => {
    const filtered = sampleQuestions.filter((q) => {
      const matchSearch = !search.trim() || q.diagramName.toLowerCase().includes(search.toLowerCase()) || q.code.toLowerCase().includes(search.toLowerCase()) || q.keyPoints.toLowerCase().includes(search.toLowerCase());
      return matchSearch;
    });
    return filtered.length ? filtered : sampleQuestions;
  }, [search]);

  const pct = Math.round((subject.completed / subject.topics) * 100);

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <AppHeader title={subject.name} showBack onBack={onBack} onProfile={onProfile} onBuy={onBuy} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }}>
<Container maxWidth={1000}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catRow}>
          {subject.categories.map((c) => {
            const active = c.name === activeCategory;
            return (
              <TouchableOpacity
                key={c.id}
                style={[styles.catPill, { backgroundColor: active ? subject.accent : colors.card, borderColor: active ? subject.accent : colors.border }]}
                onPress={() => { playFeedback('tap'); setActiveCategory(c.name); }}
                activeOpacity={0.86}
              >
                <Text style={[styles.catText, { color: active ? '#fff' : colors.navy }]}>{c.name}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
        </Container>

        <View style={[styles.progressWrap, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
          <View style={styles.progressHeader}>
            <Text style={[styles.progressTitle, { color: colors.navy }]}>{activeCategory}</Text>
            <Text style={[styles.progressPct, { color: subject.accent }]}>{pct}% complete</Text>
          </View>
          <View style={[styles.progressOuter, { backgroundColor: colors.cardAlt }]}>
            <View style={[styles.progressInner, { width: `${pct}%`, backgroundColor: subject.accent }]} />
          </View>
        </View>

        <View style={styles.searchRow}>
          <View style={[styles.searchBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="search-outline" size={18} color={colors.muted} />
            <TextInput
              placeholder="Search questions, codes, key points..."
              placeholderTextColor={colors.muted}
              style={[styles.searchInput, { color: colors.navy }]}
              value={search}
              onChangeText={setSearch}
            />
          </View>
          <TouchableOpacity style={[styles.filterBtn, { backgroundColor: colors.card, borderColor: colors.border }]} activeOpacity={0.8}>
            <Ionicons name="options-outline" size={20} color={colors.navy} />
          </TouchableOpacity>
        </View>

        <View style={styles.list}>
          {questions.map((q, i) => (
            <QuestionCard key={q.id} item={{ ...q, categoryName: activeCategory }} index={i} onPress={() => onOpenQuestion(q)} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  catRow: { paddingHorizontal: spacing.lg, paddingVertical: spacing.lg, gap: spacing.sm },
  catPill: { paddingHorizontal: spacing.lg, paddingVertical: 9, borderRadius: radius.full, borderWidth: 1 },
  catText: { fontFamily: fonts.headingSemi, fontSize: 12 },
  progressWrap: { marginHorizontal: spacing.lg, borderRadius: radius.xl, padding: spacing.lg, borderWidth: 1, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 4 },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.sm },
  progressTitle: { fontFamily: fonts.headingBold, fontSize: 14 },
  progressPct: { fontFamily: fonts.headingBold, fontSize: 12 },
  progressOuter: { height: 7, borderRadius: radius.full, overflow: 'hidden' },
  progressInner: { height: '100%', borderRadius: radius.full },
  searchRow: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.lg, marginTop: spacing.lg },
  searchBox: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderRadius: radius.lg, paddingHorizontal: spacing.md, height: 46, borderWidth: 1 },
  searchInput: { flex: 1, fontFamily: fonts.body, fontSize: 13 },
  filterBtn: { width: 46, height: 46, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  list: { paddingHorizontal: spacing.lg, marginTop: spacing.lg },
});
