import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { DiagramView } from '../components/DiagramView';
import { GlassButton } from '../components/GlassButton';
import { PressableScale } from '../components/PressableScale';
import { Question } from '../data/mock';
import { colors, fonts, radius, spacing, shadow } from '../theme';
import { playFeedback } from '../utils/feedback';

type Props = {
  question: Question;
  onBack: () => void;
  onProfile: () => void;
  onBuy: () => void;
};

export function QuestionDetailScreen({ question, onBack, onProfile, onBuy }: Props) {
  const [showAnswer, setShowAnswer] = useState(false);
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [flagged, setFlagged] = useState(false);
  const [completed, setCompleted] = useState(false);

  return (
    <View style={styles.root}>
      <AppHeader title="Question Detail" showBack onBack={onBack} onProfile={onProfile} onBuy={onBuy} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 48 }}>
        <View style={styles.badgeRow}>
          <View style={styles.codeBadge}>
            <Text style={styles.codeText}>ID: {question.code}</Text>
          </View>
          {question.isFree ? (
            <View style={styles.freeBadge}><Text style={styles.freeText}>FREE</Text></View>
          ) : (
            <View style={styles.proBadge}>
              <Ionicons name="diamond" size={10} color="#fff" />
              <Text style={styles.proText}>PRO</Text>
            </View>
          )}
        </View>

        <DiagramView name={question.diagramName} type={question.diagramType} />

        <View style={styles.body}>
          <Text style={styles.title}>{question.diagramName}</Text>
          <Text style={styles.subjectLine}>{question.subjectName} · {question.categoryName}</Text>

          <Text style={styles.sectionLabel}>Key points</Text>
          <Text style={styles.paragraph}>{question.keyPoints}</Text>

          {!question.isFree && !showAnswer && (
            <GlassButton
              label="Unlock with Pro"
              icon="lock-closed"
              variant="coral"
              fullWidth
              onPress={onBuy}
              style={{ marginTop: spacing.lg }}
            />
          )}

          <GlassButton
            label={showAnswer ? 'Hide Answer' : 'Show Answer'}
            icon={showAnswer ? 'eye-off-outline' : 'eye-outline'}
            variant="primary"
            fullWidth
            onPress={() => {
              playFeedback(showAnswer ? 'tap' : 'reveal');
              setShowAnswer((v) => !v);
            }}
            style={{ marginTop: spacing.lg }}
          />

          {showAnswer && (
            <View style={styles.answerCard}>
              <Text style={styles.sectionLabel}>Answer</Text>
              <Text style={styles.paragraph}>{question.answer}</Text>
            </View>
          )}

          <View style={styles.actionRow}>
            <PressableScale
              style={styles.actionBtn}
              onPress={() => { setLiked(!liked); setDisliked(false); }}
            >
              <Ionicons name="thumbs-up-outline" size={19} color={liked ? colors.purple[600] : colors.navy} />
              <Text style={[styles.actionText, liked && { color: colors.purple[700] }]}>Like</Text>
            </PressableScale>

            <PressableScale
              style={styles.actionBtn}
              onPress={() => { setDisliked(!disliked); setLiked(false); }}
            >
              <Ionicons name="thumbs-down-outline" size={19} color={disliked ? colors.coral[600] : colors.navy} />
              <Text style={[styles.actionText, disliked && { color: colors.coral[600] }]}>Dislike</Text>
            </PressableScale>

            <PressableScale
              style={styles.actionBtn}
              onPress={() => setBookmarked(!bookmarked)}
            >
              <Ionicons name={bookmarked ? 'bookmark' : 'bookmark-outline'} size={19} color={bookmarked ? colors.purple[600] : colors.navy} />
              <Text style={[styles.actionText, bookmarked && { color: colors.purple[700] }]}>Save</Text>
            </PressableScale>

            <PressableScale
              style={styles.actionBtn}
              onPress={() => setFlagged(!flagged)}
            >
              <Ionicons name="warning-outline" size={19} color={flagged ? colors.coral[600] : colors.navy} />
              <Text style={[styles.actionText, flagged && { color: colors.coral[600] }]}>Report</Text>
            </PressableScale>
          </View>

          <View style={styles.refCard}>
            <Ionicons name="book-outline" size={18} color={colors.purple[500]} />
            <View style={{ flex: 1 }}>
              <Text style={styles.refLabel}>Books reference</Text>
              <Text style={styles.refText}>{question.booksReference}</Text>
            </View>
          </View>

          <GlassButton
            label={completed ? 'Completed' : 'Mark Complete'}
            icon={completed ? 'checkmark-circle' : 'checkmark-circle-outline'}
            variant={completed ? 'success' : 'primary'}
            fullWidth
            onPress={() => {
              playFeedback(completed ? 'tap' : 'success');
              setCompleted(!completed);
            }}
            style={{ marginTop: spacing.lg }}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  badgeRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: spacing.lg, marginTop: spacing.lg },
  codeBadge: { backgroundColor: colors.coral[200], paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.full },
  codeText: { fontFamily: fonts.headingSemi, fontSize: 10, color: colors.coral[600] },
  freeBadge: { backgroundColor: '#DCFCE7', paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.full },
  freeText: { fontFamily: fonts.headingBold, fontSize: 10, color: '#047857' },
  proBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: colors.purple[600],
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  proText: { fontFamily: fonts.headingBold, fontSize: 10, color: '#fff' },
  body: { paddingHorizontal: spacing.lg, marginTop: spacing.lg },
  title: { fontFamily: fonts.headingBold, fontSize: 18, color: colors.purple[900] },
  subjectLine: { fontFamily: fonts.body, fontSize: 12.5, color: colors.muted, marginTop: 4, marginBottom: spacing.lg },
  sectionLabel: { fontFamily: fonts.headingSemi, fontSize: 13, color: colors.purple[700], marginBottom: 6 },
  paragraph: { fontFamily: fonts.body, fontSize: 13.5, color: colors.navy, lineHeight: 20.5 },
  answerCard: {
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginTop: spacing.md,
    ...shadow.card,
  },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.lg, gap: 6 },
  actionBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: radius.lg,
    paddingVertical: 10,
    borderWidth: 1.2,
    borderColor: 'rgba(124,58,237,0.22)',
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 4,
  },
  actionText: { fontFamily: fonts.headingSemi, fontSize: 10, color: colors.navy },
  refCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginTop: spacing.lg,
    ...shadow.card,
  },
  refLabel: { fontFamily: fonts.headingSemi, fontSize: 11, color: colors.purple[700] },
  refText: { fontFamily: fonts.body, fontSize: 12, color: colors.navy, marginTop: 2 },
});
