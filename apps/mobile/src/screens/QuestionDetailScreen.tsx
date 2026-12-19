import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { DiagramView } from '../components/DiagramView';
import { GlassButton } from '../components/GlassButton';
import { PressableScale } from '../components/PressableScale';
import { Question } from '../data/mock';
import { useTheme, fonts, radius, spacing } from '../theme';
import { Container } from '../components/Container';
import { playFeedback } from '../utils/feedback';

type Props = {
  question: Question;
  onBack: () => void;
  onProfile: () => void;
  onBuy: () => void;
};

export function QuestionDetailScreen({ question, onBack, onProfile, onBuy }: Props) {
  const { colors } = useTheme();
  const [showAnswer, setShowAnswer] = useState(false);
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [flagged, setFlagged] = useState(false);
  const [completed, setCompleted] = useState(false);

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <AppHeader title="Question Detail" showBack onBack={onBack} onProfile={onProfile} onBuy={onBuy} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }}>
<Container maxWidth={760}>
        <View style={styles.badgeRow}>
          <View style={[styles.codeBadge, { backgroundColor: colors.coral[200] }]}>
            <Text style={[styles.codeText, { color: colors.coral[600] }]}>ID: {question.code}</Text>
          </View>
          {question.isFree ? (
            <View style={[styles.freeBadge, { backgroundColor: colors.success + '22' }]}>
              <Text style={[styles.freeText, { color: colors.success }]}>FREE</Text>
            </View>
          ) : (
            <View style={[styles.proBadge, { backgroundColor: colors.purple[600] }]}>
              <Ionicons name="diamond" size={10} color="#fff" />
              <Text style={styles.proText}>PRO</Text>
            </View>
          )}
        </View>

        <DiagramView name={question.diagramName} type={question.diagramType} />

        <View style={styles.body}>
          <Text style={[styles.title, { color: colors.navy }]}>{question.diagramName}</Text>
          <Text style={[styles.subjectLine, { color: colors.muted }]}>{question.subjectName} · {question.categoryName}</Text>

          <Text style={[styles.sectionLabel, { color: colors.purple[600] }]}>Key points</Text>
          <Text style={[styles.paragraph, { color: colors.navy }]}>{question.keyPoints}</Text>

          {!question.isFree && !showAnswer && (
            <GlassButton label="Unlock with Pro" icon="lock-closed" variant="coral" fullWidth onPress={onBuy} style={{ marginTop: spacing.lg }} />
          )}

          <GlassButton
            label={showAnswer ? 'Hide Answer' : 'Show Answer'}
            icon={showAnswer ? 'eye-off-outline' : 'eye-outline'}
            variant="primary"
            fullWidth
            onPress={() => { playFeedback(showAnswer ? 'tap' : 'reveal'); setShowAnswer((v) => !v); }}
            style={{ marginTop: spacing.lg }}
          />

          {showAnswer && (
            <View style={[styles.answerCard, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
              <Text style={[styles.sectionLabel, { color: colors.purple[600] }]}>Answer</Text>
              <Text style={[styles.paragraph, { color: colors.navy }]}>{question.answer}</Text>
            </View>
          )}

          <View style={styles.actionRow}>
            <PressableScale style={[styles.actionBtn, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]} onPress={() => { setLiked(!liked); setDisliked(false); }}>
              <Ionicons name="thumbs-up-outline" size={19} color={liked ? colors.purple[600] : colors.navy} />
              <Text style={[styles.actionText, { color: colors.navy }]}>Like</Text>
            </PressableScale>
            <PressableScale style={[styles.actionBtn, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]} onPress={() => { setDisliked(!disliked); setLiked(false); }}>
              <Ionicons name="thumbs-down-outline" size={19} color={disliked ? colors.coral[600] : colors.navy} />
              <Text style={[styles.actionText, { color: colors.navy }]}>Dislike</Text>
            </PressableScale>
            <PressableScale style={[styles.actionBtn, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]} onPress={() => setBookmarked(!bookmarked)}>
              <Ionicons name={bookmarked ? 'bookmark' : 'bookmark-outline'} size={19} color={bookmarked ? colors.purple[600] : colors.navy} />
              <Text style={[styles.actionText, { color: colors.navy }]}>Save</Text>
            </PressableScale>
            <PressableScale style={[styles.actionBtn, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]} onPress={() => setFlagged(!flagged)}>
              <Ionicons name="warning-outline" size={19} color={flagged ? colors.coral[600] : colors.navy} />
              <Text style={[styles.actionText, { color: colors.navy }]}>Report</Text>
            </PressableScale>
          </View>

          <View style={[styles.refCard, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
            <Ionicons name="book-outline" size={18} color={colors.purple[500]} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.refLabel, { color: colors.purple[600] }]}>Books reference</Text>
              <Text style={[styles.refText, { color: colors.navy }]}>{question.booksReference}</Text>
            </View>
          </View>

          <GlassButton
            label={completed ? 'Completed' : 'Mark Complete'}
            icon={completed ? 'checkmark-circle' : 'checkmark-circle-outline'}
            variant={completed ? 'success' : 'primary'}
            fullWidth
            onPress={() => { playFeedback(completed ? 'tap' : 'success'); setCompleted(!completed); }}
            style={{ marginTop: spacing.lg }}
          />
        </View>
        </Container>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  badgeRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: spacing.lg, marginTop: spacing.lg },
  codeBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.full },
  codeText: { fontFamily: fonts.headingBold, fontSize: 10 },
  freeBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.full },
  freeText: { fontFamily: fonts.headingBold, fontSize: 10 },
  proBadge: { flexDirection: 'row', alignItems: 'center', gap: 3, paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.full },
  proText: { fontFamily: fonts.headingBold, fontSize: 10, color: '#fff' },
  body: { paddingHorizontal: spacing.lg, marginTop: spacing.lg },
  title: { fontFamily: fonts.headingBold, fontSize: 18 },
  subjectLine: { fontFamily: fonts.body, fontSize: 12.5, marginTop: 4, marginBottom: spacing.lg },
  sectionLabel: { fontFamily: fonts.headingBold, fontSize: 13, marginBottom: 6 },
  paragraph: { fontFamily: fonts.body, fontSize: 13.5, lineHeight: 20.5 },
  answerCard: { borderRadius: radius.xl, padding: spacing.lg, marginTop: spacing.md, borderWidth: 1, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 4 },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.lg, gap: 6 },
  actionBtn: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 4, borderRadius: radius.lg, paddingVertical: 10, borderWidth: 1, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 3 },
  actionText: { fontFamily: fonts.headingSemi, fontSize: 10 },
  refCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderRadius: radius.lg, padding: spacing.md, marginTop: spacing.lg, borderWidth: 1, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 3 },
  refLabel: { fontFamily: fonts.headingBold, fontSize: 11 },
  refText: { fontFamily: fonts.body, fontSize: 12, marginTop: 2 },
});
