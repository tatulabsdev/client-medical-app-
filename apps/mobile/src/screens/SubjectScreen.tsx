import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { QuestionCard } from '../components/QuestionCard';
import { SectionTabs } from '../components/SectionTabs';
import { Glass } from '../components/Glass';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { Subject, Question } from '../data/mock';
import { questionsFor } from '../data/content';
import { useData } from '../context/DataContext';
import { useTheme, fonts, radius } from '../theme';
import { playFeedback } from '../utils/feedback';

type Props = {
  subject: Subject;
  category: string;
  onPickCategory: (name: string) => void;
  onBack: () => void;
  onOpenQuestion: (q: Question, list: Question[]) => void;
  onProfile: () => void;
  onBuy: () => void;
};

const FILTERS = ['All', 'In progress', 'Completed', 'Not started', 'Free'] as const;
type Filter = typeof FILTERS[number];
const SORTS = ['Order', 'Free first', 'A to Z'] as const;

export function SubjectScreen({ subject, category, onPickCategory, onBack, onOpenQuestion, onProfile, onBuy }: Props) {
  const { colors } = useTheme();
  const { progress } = useData();
  const [filter, setFilter] = useState<Filter>('All');
  const [sort, setSort] = useState<typeof SORTS[number]>('Order');
  const [menu, setMenu] = useState<null | 'index' | 'sort'>(null);
  const [search, setSearch] = useState('');

  const all = useMemo(() => questionsFor(subject, category), [subject, category]);
  const list = useMemo(() => {
    let l = all.filter((q) => {
      const st = progress[q.id];
      if (filter === 'In progress' && st !== 'started') return false;
      if (filter === 'Completed' && st !== 'completed') return false;
      if (filter === 'Not started' && st) return false;
      if (filter === 'Free' && !q.isFree) return false;
      const t = search.trim().toLowerCase();
      return !t || [q.diagramName, q.code, q.keyPoints].join(' ').toLowerCase().includes(t);
    });
    if (sort === 'Free first') l = [...l].sort((a, b) => Number(b.isFree) - Number(a.isFree));
    if (sort === 'A to Z') l = [...l].sort((a, b) => a.diagramName.localeCompare(b.diagramName));
    return l;
  }, [all, progress, filter, sort, search]);

  const done = all.filter((q) => progress[q.id] === 'completed').length;
  const pct = Math.round((done / all.length) * 100);

  const Menu = ({ items, onPick, current }: { items: { label: string; sub?: string }[]; onPick: (i: number) => void; current?: string }) => (
    <View style={[styles.menu, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
      {items.map((it, i) => (
        <TouchableOpacity key={it.label} onPress={() => { playFeedback('tap'); onPick(i); setMenu(null); }} style={[styles.menuRow, i < items.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border }]}>
          <Text style={[styles.menuText, { color: it.label === current ? colors.purple[600] : colors.navy }]} numberOfLines={1}>{it.label}</Text>
          {!!it.sub && <Text style={[styles.menuSub, { color: colors.muted }]}>{it.sub}</Text>}
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <View style={styles.root}>
      <AppHeader title={subject.name} showBack onBack={onBack} onProfile={onProfile} onBuy={onBuy} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }} onScrollBeginDrag={() => setMenu(null)}>
        <Container maxWidth={1000}>
          <SectionTabs subject={subject} active={category} onPick={(c) => { setFilter('All'); setSearch(''); onPickCategory(c); }} />

          <Reveal key={category}>
            <Glass style={styles.progress} rounded={22}>
              <View style={styles.progressHead}>
                <Text style={[styles.progressTitle, { color: colors.navy }]} numberOfLines={1}>{category}</Text>
                <Text style={[styles.progressPct, { color: subject.accent }]}>{pct}% complete</Text>
              </View>
              <View style={[styles.track, { backgroundColor: colors.cardAlt }]}><View style={[styles.fill, { width: `${Math.max(pct, 2)}%`, backgroundColor: subject.accent }]} /></View>
              <Text style={[styles.progressSub, { color: colors.muted }]}>{done} of {all.length} questions done</Text>
            </Glass>
          </Reveal>

          {/* filter tabs (as in the client's reference app) */}
          <View style={styles.filters}>
            {FILTERS.map((f) => {
              const on = f === filter;
              return (
                <TouchableOpacity key={f} onPress={() => { playFeedback('tap'); setFilter(f); }} style={[styles.fChip, { backgroundColor: on ? colors.purple[500] : colors.glassBg, borderColor: on ? colors.purple[500] : colors.glassBorder }]}>
                  <Text style={[styles.fText, { color: on ? '#fff' : colors.navy }]}>{f}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={[styles.toolRow, { zIndex: 30 }]}>
            <View style={[styles.search, { backgroundColor: colors.glassBg, borderColor: colors.glassBorder }]}>
              <Ionicons name="search-outline" size={17} color={colors.muted} />
              <TextInput value={search} onChangeText={setSearch} placeholder="Search in this section" placeholderTextColor={colors.muted} style={[styles.searchInput, { color: colors.navy }, Platform.OS === 'web' && ({ outlineStyle: 'none' } as any)]} />
            </View>
            <View>
              <TouchableOpacity onPress={() => { playFeedback('tap'); setMenu(menu === 'index' ? null : 'index'); }} style={[styles.tool, { backgroundColor: colors.glassBg, borderColor: colors.glassBorder }]}>
                <Ionicons name="list" size={17} color={colors.navy} /><Text style={[styles.toolText, { color: colors.navy }]}>Index</Text>
              </TouchableOpacity>
              {menu === 'index' && (
                <Menu current={category} items={subject.categories.map((c) => ({ label: c.name, sub: `${questionsFor(subject, c.name).length} questions` }))} onPick={(i) => { setFilter('All'); onPickCategory(subject.categories[i].name); }} />
              )}
            </View>
            <View>
              <TouchableOpacity onPress={() => { playFeedback('tap'); setMenu(menu === 'sort' ? null : 'sort'); }} style={[styles.tool, { backgroundColor: colors.glassBg, borderColor: colors.glassBorder }]}>
                <Ionicons name="swap-vertical" size={17} color={colors.navy} /><Text style={[styles.toolText, { color: colors.navy }]}>Sort</Text>
              </TouchableOpacity>
              {menu === 'sort' && <Menu current={sort} items={SORTS.map((s) => ({ label: s }))} onPick={(i) => setSort(SORTS[i])} />}
            </View>
          </View>

          <View style={styles.list}>
            {list.map((q, i) => <QuestionCard key={q.id} item={q} index={i} onPress={() => onOpenQuestion(q, list)} />)}
            {!list.length && (
              <Glass style={styles.empty} rounded={22}>
                <Ionicons name="funnel-outline" size={30} color={colors.muted} />
                <Text style={[styles.menuText, { color: colors.navy, marginTop: 8 }]}>Nothing here yet</Text>
                <Text style={[styles.menuSub, { color: colors.muted }]}>Try another filter or clear the search.</Text>
              </Glass>
            )}
          </View>
        </Container>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  progress: { marginHorizontal: 16, marginTop: 16, padding: 16 },
  progressHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, gap: 8 },
  progressTitle: { flex: 1, fontFamily: fonts.headingBold, fontSize: 14.5 },
  progressPct: { fontFamily: fonts.headingBold, fontSize: 12 },
  track: { height: 7, borderRadius: 4, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 4 },
  progressSub: { fontFamily: fonts.body, fontSize: 11.5, marginTop: 8 },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: 16, marginTop: 16 },
  fChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: radius.full, borderWidth: 1 },
  fText: { fontFamily: fonts.headingSemi, fontSize: 12 },
  toolRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, paddingHorizontal: 16, marginTop: 14 },
  search: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, height: 44, paddingHorizontal: 12, borderRadius: radius.lg, borderWidth: 1 },
  searchInput: { flex: 1, fontFamily: fonts.body, fontSize: 13 },
  tool: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 44, paddingHorizontal: 12, borderRadius: radius.lg, borderWidth: 1 },
  toolText: { fontFamily: fonts.headingSemi, fontSize: 12.5 },
  menu: { position: 'absolute', top: 50, right: 0, minWidth: 230, borderRadius: 16, borderWidth: 1, zIndex: 50, shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.25, shadowRadius: 22, elevation: 20, overflow: 'hidden' },
  menuRow: { paddingHorizontal: 14, paddingVertical: 12 },
  menuText: { fontFamily: fonts.headingSemi, fontSize: 13 },
  menuSub: { fontFamily: fonts.body, fontSize: 11.5, marginTop: 1 },
  list: { paddingHorizontal: 16, marginTop: 16, zIndex: 1 },
  empty: { alignItems: 'center', padding: 30 },
});
