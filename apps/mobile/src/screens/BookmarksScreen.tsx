import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { BottomNav } from '../components/BottomNav';
import { Container } from '../components/Container';
import { Glass } from '../components/Glass';
import { Reveal } from '../components/Reveal';
import { ConfirmModal } from '../components/ConfirmModal';
import { Question } from '../data/mock';
import { allQuestions } from '../data/content';
import { BOOKMARK_META, BOOKMARK_TYPES } from '../data/bookmarks';
import { BookmarkType, useData } from '../context/DataContext';
import { useTheme, fonts, radius, spacing } from '../theme';
import { playFeedback } from '../utils/feedback';

type Props = { onBack: () => void; onOpenQuestion: (q: Question, list: Question[]) => void; onProfile: () => void; onBuy: () => void; onGo: (s: string) => void };

export function BookmarksScreen({ onBack, onOpenQuestion, onProfile, onBuy, onGo }: Props) {
  const { colors } = useTheme();
  const { bookmarks, clearBookmarks } = useData();
  const [type, setType] = useState<BookmarkType | 'all'>('all');
  const [menu, setMenu] = useState(false);
  const [confirm, setConfirm] = useState<null | { title: string; body: string; run: () => void }>(null);

  const shown = bookmarks.filter((b) => type === 'all' || b.type === type);
  const groups = useMemo(() => {
    const m = new Map<string, typeof bookmarks>();
    shown.forEach((b) => m.set(b.subjectName, [...(m.get(b.subjectName) ?? []), b]));
    return [...m.entries()];
  }, [shown]);
  const byId = useMemo(() => new Map(allQuestions().map((q) => [q.id, q])), []);
  const open = (qid: string) => { const q = byId.get(qid); if (q) onOpenQuestion(q, shown.map((b) => byId.get(b.qid)!).filter(Boolean)); };
  const ask = (title: string, body: string, run: () => void) => { setMenu(false); setConfirm({ title, body, run }); };

  return (
    <View style={styles.root}>
      <AppHeader title="Bookmarks" showBack onBack={onBack} onProfile={onProfile} onBuy={onBuy} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 130 }}>
        <Container maxWidth={780}>
          <View style={styles.head}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.h, { color: colors.navy }]}>Saved questions</Text>
              <Text style={[styles.s, { color: colors.muted }]}>{bookmarks.length} saved</Text>
            </View>
            {!!bookmarks.length && (
              <View style={{ zIndex: 20 }}>
                <TouchableOpacity onPress={() => { playFeedback('tap'); setMenu(!menu); }} style={[styles.clear, { backgroundColor: colors.glassBg, borderColor: colors.glassBorder }]}>
                  <Ionicons name="trash-outline" size={16} color={colors.coral[600]} /><Text style={[styles.clearText, { color: colors.coral[600] }]}>Clear</Text>
                </TouchableOpacity>
                {menu && (
                  <View style={[styles.menu, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
                    <TouchableOpacity style={styles.mRow} onPress={() => ask('Clear all bookmarks?', 'Every saved question will be removed.', () => clearBookmarks())}>
                      <Text style={[styles.mText, { color: colors.coral[600] }]}>Clear everything</Text>
                    </TouchableOpacity>
                    {BOOKMARK_TYPES.filter((t) => bookmarks.some((b) => b.type === t)).map((t) => (
                      <TouchableOpacity key={t} style={styles.mRow} onPress={() => ask(`Clear all “${BOOKMARK_META[t].label}”?`, 'Only this type will be removed.', () => clearBookmarks({ type: t }))}>
                        <Ionicons name={BOOKMARK_META[t].icon as any} size={16} color={BOOKMARK_META[t].color} /><Text style={[styles.mText, { color: colors.navy }]}>All “{BOOKMARK_META[t].label}”</Text>
                      </TouchableOpacity>
                    ))}
                    {[...new Set(bookmarks.map((b) => b.subjectName))].map((sn) => (
                      <TouchableOpacity key={sn} style={styles.mRow} onPress={() => ask(`Clear ${sn}?`, 'All bookmarks in this subject will be removed.', () => clearBookmarks({ subjectName: sn }))}>
                        <Ionicons name="library-outline" size={16} color={colors.muted} /><Text style={[styles.mText, { color: colors.navy }]} numberOfLines={1}>Subject: {sn}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            )}
          </View>

          <View style={styles.chips}>
            {(['all', ...BOOKMARK_TYPES] as const).map((t) => {
              const on = type === t; const meta = t === 'all' ? null : BOOKMARK_META[t];
              const n = t === 'all' ? bookmarks.length : bookmarks.filter((b) => b.type === t).length;
              return (
                <TouchableOpacity key={t} onPress={() => { playFeedback('tap'); setType(t); }} style={[styles.chip, { backgroundColor: on ? (meta?.color ?? colors.purple[500]) : colors.glassBg, borderColor: on ? (meta?.color ?? colors.purple[500]) : colors.glassBorder }]}>
                  {meta && <Ionicons name={meta.icon as any} size={14} color={on ? '#fff' : meta.color} />}
                  <Text style={[styles.chipText, { color: on ? '#fff' : colors.navy }]}>{meta?.label ?? 'All'} · {n}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {groups.map(([sn, items], gi) => (
            <Reveal key={sn} delay={gi * 60}>
              <Text style={[styles.group, { color: colors.muted }]}>{sn.toUpperCase()}</Text>
              {items.map((b) => (
                <TouchableOpacity key={b.qid} activeOpacity={0.88} onPress={() => open(b.qid)} style={{ marginBottom: 10 }}>
                  <Glass rounded={18} style={styles.item}>
                    <View style={[styles.ico, { backgroundColor: BOOKMARK_META[b.type].color + '22' }]}><Ionicons name={BOOKMARK_META[b.type].icon as any} size={19} color={BOOKMARK_META[b.type].color} /></View>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.iTitle, { color: colors.navy }]} numberOfLines={2}>{b.title}</Text>
                      <Text style={[styles.iSub, { color: colors.muted }]}>{b.categoryName} · {b.code}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={16} color={colors.muted} />
                  </Glass>
                </TouchableOpacity>
              ))}
            </Reveal>
          ))}

          {!shown.length && (
            <Glass rounded={24} style={styles.empty}>
              <Ionicons name="bookmark-outline" size={34} color={colors.purple[400]} />
              <Text style={[styles.h, { color: colors.navy, marginTop: 10, fontSize: 16 }]}>{bookmarks.length ? 'Nothing in this type' : 'No bookmarks yet'}</Text>
              <Text style={[styles.s, { color: colors.muted, textAlign: 'center' }]}>Open any question and tap Save to mark it as Important, Revise later or Doubt.</Text>
            </Glass>
          )}
        </Container>
      </ScrollView>
      <BottomNav active="home" onChange={(k) => onGo(k)} />
      <ConfirmModal visible={!!confirm} danger title={confirm?.title ?? ''} body={confirm?.body} confirmLabel="Clear" onCancel={() => setConfirm(null)} onConfirm={() => { confirm?.run(); setConfirm(null); }} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  head: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.lg, paddingTop: spacing.lg, zIndex: 20 },
  h: { fontFamily: fonts.headingExtraBold, fontSize: 21 },
  s: { fontFamily: fonts.body, fontSize: 12.5, marginTop: 2 },
  clear: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, height: 40, borderRadius: radius.full, borderWidth: 1 },
  clearText: { fontFamily: fonts.headingSemi, fontSize: 12.5 },
  menu: { position: 'absolute', top: 46, right: 0, minWidth: 250, borderRadius: 16, borderWidth: 1, zIndex: 60, overflow: 'hidden', shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.25, shadowRadius: 22, elevation: 20 },
  mRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 13 },
  mText: { fontFamily: fonts.headingSemi, fontSize: 13, flexShrink: 1 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: spacing.lg, marginVertical: spacing.lg, zIndex: 1 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 13, paddingVertical: 9, borderRadius: radius.full, borderWidth: 1 },
  chipText: { fontFamily: fonts.headingSemi, fontSize: 12 },
  group: { fontFamily: fonts.bodyBold, fontSize: 10.5, letterSpacing: 1.2, paddingHorizontal: spacing.lg, marginBottom: 8, marginTop: 6 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, marginHorizontal: spacing.lg },
  ico: { width: 40, height: 40, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  iTitle: { fontFamily: fonts.headingSemi, fontSize: 13.5 },
  iSub: { fontFamily: fonts.body, fontSize: 11.5, marginTop: 2 },
  empty: { alignItems: 'center', padding: 34, marginHorizontal: spacing.lg },
});
