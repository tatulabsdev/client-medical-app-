import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, fonts, radius, spacing, shadow } from '../theme';
import { playFeedback } from '../utils/feedback';

type Props = {
  name: string;
  topics: number;
  completed: number;
  accent: string;
  index: number;
  onPress?: () => void;
};

export function SubjectCard({ name, topics, completed, accent, index, onPress }: Props) {
  const { colors } = useTheme();
  const pct = Math.max(1, Math.round((completed / topics) * 100));
  const anim = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(14)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(anim, { toValue: 1, duration: 450, delay: index * 70, useNativeDriver: false }),
      Animated.spring(slide, { toValue: 0, delay: index * 70, useNativeDriver: true, damping: 15 }),
    ]).start();
  }, []);

  const widthInterp = anim.interpolate({ inputRange: [0, 1], outputRange: ['0%', `${pct}%`] });

  return (
    <Animated.View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow, opacity: anim, transform: [{ translateY: slide }] }]}>
      <TouchableOpacity activeOpacity={0.9} style={styles.press} onPress={() => { playFeedback('tap'); onPress?.(); }}>
        <View style={[styles.accentBar, { backgroundColor: accent }]} />
        <View style={styles.content}>
          <View style={styles.topRow}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.name, { color: colors.navy }]} numberOfLines={1}>{name}</Text>
              <Text style={[styles.topics, { color: colors.muted }]}>{topics} important topics</Text>
            </View>
            <View style={[styles.pctBadge, { backgroundColor: accent + '22' }]}>
              <Text style={[styles.pctText, { color: accent }]}>{pct}%</Text>
            </View>
          </View>

          <View style={[styles.progressOuter, { backgroundColor: colors.cardAlt }]}>
            <Animated.View style={[styles.progressInner, { backgroundColor: accent, width: widthInterp }]} />
          </View>

          <View style={styles.bottomRow}>
            <Text style={[styles.completedText, { color: colors.muted }]}>{completed} of {topics} completed</Text>
            <View style={styles.ctaRow}>
              <Text style={[styles.ctaText, { color: accent }]}>Continue</Text>
              <Ionicons name="chevron-forward" size={14} color={accent} />
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.xl, marginBottom: spacing.md, overflow: 'hidden', borderWidth: 1, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.12, shadowRadius: 14, elevation: 5 },
  press: { flexDirection: 'row' },
  accentBar: { width: 5 },
  content: { flex: 1, padding: spacing.lg },
  topRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  name: { fontFamily: fonts.headingBold, fontSize: 15, marginBottom: 2 },
  topics: { fontFamily: fonts.body, fontSize: 12 },
  pctBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: radius.full },
  pctText: { fontFamily: fonts.headingBold, fontSize: 13 },
  progressOuter: { height: 6, borderRadius: radius.full, overflow: 'hidden', marginBottom: spacing.md },
  progressInner: { height: '100%', borderRadius: radius.full },
  bottomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  completedText: { fontFamily: fonts.body, fontSize: 11 },
  ctaRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  ctaText: { fontFamily: fonts.headingBold, fontSize: 12 },
});
