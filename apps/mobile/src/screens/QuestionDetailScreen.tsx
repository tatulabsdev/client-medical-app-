import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { DiagramView } from '../components/DiagramView';
import { GlassButton } from '../components/GlassButton';
import { Glass } from '../components/Glass';
import { Container } from '../components/Container';
import { SectionTabs } from '../components/SectionTabs';
import { ProtectedContent } from '../components/ProtectedContent';
import { Reveal } from '../components/Reveal';
import { Question, Subject } from '../data/mock';
import { BOOKMARK_META, BOOKMARK_TYPES } from '../data/bookmarks';
import { useData } from '../context/DataContext';
import { useTheme, fonts, radius, spacing } from '../theme';
import { playFeedback } from '../utils/feedback';

type Props = {
  question: Question;
  list: Question[];
  subject: Subject;
  onNavigate: (q: Question) => void;
  onPickCategory: (name: string) => void;
  onBack: () => void;
  onProfile: () => void;
  onBuy: () => void;
};

const MARKING: Record<string, string[]> = {
  default: ['Correct identification: 1 mark', 'Key features or steps: 2 marks', 'Applied or clinical point: 1 mark', 'Presentation and viva answer: 1 mark'],
  osce: ['Introduction and consent: 1 mark', 'Correct sequence of steps: 3 marks', 'Safety and hygiene: 1 mark', 'Interpretation / counselling: 1 mark'],
};
const REASONS = ['Answer looks wrong', 'Wrong or unclear image', 'Spelling or typo', 'Something else'];

export function QuestionDetailScreen({ question, list, subject, onNavigate, onPickCategory, onBack, onProfile, onBuy }: Props) {
  const { colors } = useTheme();
  const { progress, markStarted, toggleCompleted, bookmarkOf, setBookmark } = useData();
  const [hidden, setHidden] = useState(false);
  const [liked, setLiked] = useState<null | 'up' | 'down'>(null);
  const [picker, setPicker] = useState(false);
  const [report, setReport] = useState(false);
  const [thanks, setThanks] = useState(false);

  const idx = Math.max(0, list.findIndex((q) => q.id === question.id));
  const prev = list[idx - 1];
  const next = list[idx + 1];
  const done = progress[question.id] === 'completed';
  const bm = bookmarkOf(question.id);
  const marking = /osce|ospe/i.test(question.categoryName) ? MARKING.osce : MARKING.default;

  useEffect(() => { markStarted(question.id); setHidden(false); setLiked(null); setPicker(false); setThanks(false); }, [question.id]);

  const go = (q?: Question) => { if (q) { playFeedback('tap'); onNavigate(q); } };

  return (
    <View style={styles.root}>
      <AppHeader title="Question" showBack onBack={onBack} onProfile={onProfile} onBuy={onBuy} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }}>
        <Container maxWidth={780}>
          <SectionTabs subject={subject} active={question.categoryName} onPick={onPickCategory} />

          <ProtectedContent>
            <Reveal key={question.id}>
              <View style={styles.badgeRow}>
                <View style={[styles.badge, { backgroundColor: colors.coral[100] }]}><Text style={[styles.badgeText, { color: colors.coral[600] }]}>ID: {question.code}</Text></View>
                {question.isFree ? (
                  <View style={[styles.badge, { backgroundColor: colors.success + '22' }]}><Text style={[styles.badgeText, { color: colors.success }]}>FREE</Text></View>
                ) : (
                  <View style={[styles.badge, { backgroundColor: colors.purple[600], flexDirection: 'row', gap: 4, alignItems: 'center' }]}><Ionicons name="diamond" size={10} color="#fff" /><Text style={[styles.badgeText, { color: '#fff' }]}>PRO</Text></View>
                )}
                <View style={{ flex: 1 }} />
                <Text style={[styles.counter, { color: colors.muted }]}>{idx + 1} / {list.length}</Text>
              </View>

              <DiagramView name={question.diagramName} type={question.diagramType} />

              <View style={styles.body}>
                <Text style={[styles.title, { color: colors.navy }]}>{question.diagramName}</Text>
                <Text style={[styles.line, { color: colors.muted }]}>{question.subjectName} · {question.categoryName}</Text>

                <Text style={[styles.label, { color: colors.purple[600] }]}>Key points</Text>
                <Text style={[styles.para, { color: colors.navy }]}>{question.keyPoints}</Text>

                {/* answer is open by default; a small button on the side hides it */}
                <Glass style={styles.answer} rounded={22}>
                  <View style={styles.answerHead}>
                    <Text style={[styles.label, { color: colors.purple[600], marginTop: 0 }]}>Answer</Text>
                    <TouchableOpacity onPress={() => { playFeedback('tap'); setHidden(!hidden); }} style={[styles.hide, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}>
                      <Ionicons name={hidden ? 'eye-outline' : 'eye-off-outline'} size={14} color={colors.navy} />
                      <Text style={[styles.hideText, { color: colors.navy }]}>{hidden ? 'Show' : 'Hide answer'}</Text>
                    </TouchableOpacity>
                  </View>
                  {hidden ? <Text style={[styles.para, { color: colors.muted, marginTop: 10 }]}>Answer hidden. Try recalling it, then tap Show.</Text> : <Text style={[styles.para, { color: colors.navy, marginTop: 10 }]}>{question.answer}</Text>}
                </Glass>

                <Glass style={styles.card} rounded={20}>
                  <Text style={[styles.label, { color: colors.purple[600], marginTop: 0 }]}>Marking scheme</Text>
                  {marking.map((m) => (
                    <View key={m} style={styles.markRow}><View style={[styles.dot, { backgroundColor: subject.accent }]} /><Text style={[styles.markText, { color: colors.navy }]}>{m}</Text></View>
                  ))}
                </Glass>

                <View style={styles.actions}>
                  {([['up', 'thumbs-up', 'Like'], ['down', 'thumbs-down', 'Dislike']] as const).map(([k, icon, lbl]) => (
                    <TouchableOpacity key={k} onPress={() => { playFeedback('tap'); setLiked(liked === k ? null : k); }} style={[styles.act, { backgroundColor: liked === k ? colors.purple[500] : colors.glassBg, borderColor: liked === k ? colors.purple[500] : colors.glassBorder }]}>
                      <Ionicons name={(liked === k ? icon : `${icon}-outline`) as any} size={18} color={liked === k ? '#fff' : colors.navy} />
                      <Text style={[styles.actText, { color: liked === k ? '#fff' : colors.navy }]}>{lbl}</Text>
                    </TouchableOpacity>
                  ))}
                  <TouchableOpacity onPress={() => { playFeedback('tap'); setPicker(!picker); }} style={[styles.act, { backgroundColor: bm ? BOOKMARK_META[bm].color : colors.glassBg, borderColor: bm ? BOOKMARK_META[bm].color : colors.glassBorder }]}>
                    <Ionicons name={(bm ? BOOKMARK_META[bm].icon : 'bookmark-outline') as any} size={18} color={bm ? '#fff' : colors.navy} />
                    <Text style={[styles.actText, { color: bm ? '#fff' : colors.navy }]}>{bm ? BOOKMARK_META[bm].label : 'Save'}</Text>
                  </TouchableOpacity>
                </View>

                {picker && (
                  <Reveal>
                    <Glass style={styles.picker} rounded={18}>
                      {BOOKMARK_TYPES.map((t) => (
                        <TouchableOpacity key={t} onPress={() => { playFeedback('success'); setBookmark(question, bm === t ? null : t); setPicker(false); }} style={[styles.pick, bm === t && { backgroundColor: BOOKMARK_META[t].color + '22' }]}>
                          <Ionicons name={BOOKMARK_META[t].icon as any} size={22} color={BOOKMARK_META[t].color} />
                          <Text style={[styles.pickText, { color: colors.navy }]}>{BOOKMARK_META[t].label}</Text>
                        </TouchableOpacity>
                      ))}
                      {bm && (
                        <TouchableOpacity onPress={() => { setBookmark(question, null); setPicker(false); }} style={styles.pick}>
                          <Ionicons name="close-circle-outline" size={22} color={colors.muted} /><Text style={[styles.pickText, { color: colors.muted }]}>Remove</Text>
                        </TouchableOpacity>
                      )}
                    </Glass>
                  </Reveal>
                )}

                <Glass style={styles.card} rounded={20}>
                  <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
                    <Ionicons name="book-outline" size={20} color={colors.purple[600]} />
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.label, { color: colors.purple[600], marginTop: 0, fontSize: 11 }]}>Books reference</Text>
                      <Text style={[styles.para, { color: colors.navy, fontSize: 13 }]}>{question.booksReference}</Text>
                    </View>
                  </View>
                </Glass>

                <GlassButton label={done ? 'Completed ✓' : 'Mark complete'} icon={done ? 'checkmark-done' : 'checkmark-circle-outline'} variant={done ? 'success' : 'primary'} fullWidth onPress={() => { playFeedback('success'); toggleCompleted(question.id); }} style={{ marginTop: spacing.lg }} />

                <View style={styles.navRow}>
                  <GlassButton label="Back" icon="chevron-back" variant="white" disabled={!prev} onPress={() => go(prev)} style={{ flex: 1 }} />
                  <GlassButton label="Next" icon="chevron-forward" variant="primary" disabled={!next} onPress={() => go(next)} style={{ flex: 1 }} />
                </View>

                <TouchableOpacity onPress={() => { setThanks(false); setReport(true); }} style={styles.report}>
                  <Ionicons name="flag-outline" size={14} color={colors.muted} />
                  <Text style={[styles.reportText, { color: colors.muted }]}>Report a problem with this question</Text>
                </TouchableOpacity>
              </View>
            </Reveal>
          </ProtectedContent>
        </Container>
      </ScrollView>

      <Modal transparent visible={report} animationType="fade" onRequestClose={() => setReport(false)}>
        <View style={[styles.mBg, { backgroundColor: colors.overlay }]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setReport(false)} />
          <View style={[styles.modal, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {thanks ? (
              <>
                <Ionicons name="checkmark-circle" size={44} color={colors.success} style={{ alignSelf: 'center' }} />
                <Text style={[styles.mTitle, { color: colors.navy, textAlign: 'center' }]}>Thanks for telling us</Text>
                <Text style={[styles.para, { color: colors.muted, textAlign: 'center' }]}>We will review question {question.code}.</Text>
                <GlassButton label="Close" variant="primary" fullWidth onPress={() => setReport(false)} style={{ marginTop: 16 }} />
              </>
            ) : (
              <>
                <Text style={[styles.mTitle, { color: colors.navy }]}>What is wrong?</Text>
                {REASONS.map((r) => (
                  <TouchableOpacity key={r} onPress={() => { playFeedback('success'); setThanks(true); }} style={[styles.reason, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}>
                    <Text style={[styles.pickText, { color: colors.navy }]}>{r}</Text><Ionicons name="chevron-forward" size={15} color={colors.muted} />
                  </TouchableOpacity>
                ))}
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  badgeRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, marginTop: 16 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 99 },
  badgeText: { fontFamily: fonts.bodyBold, fontSize: 10.5 },
  counter: { fontFamily: fonts.bodySemi, fontSize: 12 },
  body: { paddingHorizontal: 16, paddingTop: 16 },
  title: { fontFamily: fonts.headingExtraBold, fontSize: 20 },
  line: { fontFamily: fonts.body, fontSize: 12.5, marginTop: 2 },
  label: { fontFamily: fonts.headingBold, fontSize: 13, marginTop: 18, marginBottom: 4 },
  para: { fontFamily: fonts.body, fontSize: 14, lineHeight: 22 },
  answer: { padding: 16, marginTop: 18 },
  answerHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  hide: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 11, paddingVertical: 6, borderRadius: 99, borderWidth: 1 },
  hideText: { fontFamily: fonts.headingSemi, fontSize: 11.5 },
  card: { padding: 16, marginTop: 14 },
  markRow: { flexDirection: 'row', gap: 10, alignItems: 'center', paddingVertical: 5 },
  dot: { width: 7, height: 7, borderRadius: 4 },
  markText: { fontFamily: fonts.bodyMedium, fontSize: 13, flex: 1 },
  actions: { flexDirection: 'row', gap: 8, marginTop: 16 },
  act: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, height: 46, borderRadius: radius.lg, borderWidth: 1 },
  actText: { fontFamily: fonts.headingSemi, fontSize: 12 },
  picker: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, padding: 10, marginTop: 10 },
  pick: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, paddingVertical: 10, borderRadius: 14 },
  pickText: { fontFamily: fonts.headingSemi, fontSize: 13 },
  navRow: { flexDirection: 'row', gap: 10, marginTop: 12 },
  report: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 26, padding: 10 },
  reportText: { fontFamily: fonts.bodyMedium, fontSize: 12 },
  mBg: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  modal: { position: 'relative', zIndex: 5, width: '100%', maxWidth: 380, borderRadius: 26, borderWidth: 1, padding: 20, gap: 10 },
  mTitle: { fontFamily: fonts.headingExtraBold, fontSize: 17, marginBottom: 4 },
  reason: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 14, borderRadius: 14, borderWidth: 1 },
});
