import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { DiagramView } from '../components/DiagramView';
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
            <TouchableOpacity
              style={styles.unlockBtn}
              activeOpacity={0.88}
              onPress={() => {
                playFeedback('tap');
                onBuy();
              }}
            >
              <Ionicons name="lock-closed" size={15} color="#fff" />
              <Text style={styles.unlockText}>Unlock with Pro</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={styles.showBtn}
            activeOpacity={0.88}
            onPress={() => {
              playFeedback(showAnswer ? 'tap' : 'reveal');
              setShowAnswer((v) => !v);
            }}
          >
            <Ionicons name={showAnswer ? 'eye-off-outline' : 'eye-outline'} size={17} color="#fff" />
            <Text style={styles.showBtnText}>{showAnswer ? 'Hide Answer' : 'Show Answer'}</Text>
          </TouchableOpacity>

          {showAnswer && (
            <View style={styles.answerCard}>
              <Text style={styles.sectionLabel}>Answer</Text>
              <Text style={styles.paragraph}>{question.answer}</Text>
            </View>
          )}

          <View style={styles.actionRow}>
            <TouchableOpacity
              style={[styles.actionBtn, liked && styles.actionActive]}
              onPress={() => {
                playFeedback('tap');
                setLiked(!liked);
                setDisliked(false);
              }}
              activeOpacity={0.8}
            >
              <Ionicons name="thumbs-up-outline" size={19} color={liked ? colors.purple[500] : colors.navy} />
              <Text style={styles.actionText}>Like</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, disliked && styles.actionActive]}
              onPress={() => {
                playFeedback('tap');
                setDisliked(!disliked);
                setLiked(false);
              }}
              activeOpacity={0.8}
            >
              <Ionicons name="thumbs-down-outline" size={19} color={disliked ? colors.coral[500] : colors.navy} />
              <Text style={styles.actionText}>Dislike</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, bookmarked && styles.actionActive]}
              onPress={() => {
                playFeedback('tap');
                setBookmarked(!bookmarked);
              }}
              activeOpacity={0.8}
            >
              <Ionicons name={bookmarked ? 'bookmark' : 'bookmark-outline'} size={19} color={bookmarked ? colors.purple[500] : colors.navy} />
              <Text style={styles.actionText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, flagged && styles.actionActive]}
              onPress={() => {
                playFeedback('tap');
                setFlagged(!flagged);
              }}
              activeOpacity={0.8}
            >
              <Ionicons name="warning-outline" size={19} color={flagged ? colors.coral[500] : colors.navy} />
              <Text style={styles.actionText}>Report</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.refCard}>
            <Ionicons name="book-outline" size={18} color={colors.purple[500]} />
            <View style={{ flex: 1 }}>
              <Text style={styles.refLabel}>Books reference</Text>
              <Text style={styles.refText}>{question.booksReference}</Text>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.completeBtn, completed && styles.completeDone]}
            activeOpacity={0.88}
            onPress={() => {
              playFeedback(completed ? 'tap' : 'success');
              setCompleted(!completed);
            }}
          >
            <Ionicons name={completed ? 'checkmark-circle' : 'checkmark-circle-outline'} size={18} color="#fff" />
            <Text style={styles.completeText}>{completed ? 'Completed' : 'Mark Complete'}</Text>
          </TouchableOpacity>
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
  freeBadge: { backgroundColor: colors.success + '22', paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.full },
  freeText: { fontFamily: fonts.headingBold, fontSize: 10, color: '#059669' },
  proBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: colors.purple[500],
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  proText: { fontFamily: fonts.headingBold, fontSize: 10, color: '#fff' },
  body: { paddingHorizontal: spacing.lg, marginTop: spacing.lg },
  title: { fontFamily: fonts.headingBold, fontSize: 18, color: colors.purple[900] },
  subjectLine: { fontFamily: fonts.body, fontSize: 12, color: colors.muted, marginTop: 4, marginBottom: spacing.lg },
  sectionLabel: { fontFamily: fonts.headingSemi, fontSize: 13, color: colors.purple[700], marginBottom: 6 },
  paragraph: { fontFamily: fonts.body, fontSize: 13.5, color: colors.navy, lineHeight: 20 },
  unlockBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    backgroundColor: colors.coral[500],
    borderRadius: radius.lg,
    paddingVertical: 12,
    marginTop: spacing.lg,
  },
  unlockText: { fontFamily: fonts.headingSemi, fontSize: 14, color: '#fff' },
  showBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.purple[500],
    borderRadius: radius.lg,
    paddingVertical: 14,
    marginTop: spacing.lg,
    ...shadow.floating,
  },
  showBtnText: { fontFamily: fonts.headingSemi, fontSize: 14, color: '#fff' },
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
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  actionActive: { borderColor: colors.purple[300], backgroundColor: colors.purple[50] },
  actionText: { fontFamily: fonts.bodyMedium, fontSize: 10, color: colors.navy },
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
  completeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.purple[500],
    borderRadius: radius.lg,
    paddingVertical: 14,
    marginTop: spacing.lg,
  },
  completeDone: { backgroundColor: '#059669' },
  completeText: { fontFamily: fonts.headingBold, fontSize: 14, color: '#fff' },
});
