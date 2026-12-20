import { Container } from '../components/Container';
import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle } from 'react-native-svg';
import { AppHeader } from '../components/AppHeader';
import { StreakCard } from '../components/StreakCard';
import { BottomNav } from '../components/BottomNav';
import { weakTopics, weeklyStudyData, subjectsByYear } from '../data/mock';
import { useTheme, fonts, radius, spacing } from '../theme';
import { playFeedback } from '../utils/feedback';
import { useResponsive } from '../utils/useResponsive';
import { Grid } from '../components/Grid';

type Props = { onGo: (screen: string) => void };
const heat = [1, 2, 0, 3, 1, 0, 2, 3, 3, 1, 0, 2, 1, 3, 0, 0, 2, 1, 3, 2, 0, 1, 3, 1, 2, 0, 0, 3];

function Ring({ pct, size = 64, stroke = 7, color, track }: { pct: number; size?: number; stroke?: number; color: string; track: string }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={stroke} fill="none" />
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none" strokeDasharray={`${circ} ${circ}`} strokeDashoffset={offset} strokeLinecap="round" transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      </Svg>
      <Text style={[styles.ringText, { color }]}>{pct}%</Text>
    </View>
  );
}

export function AnalyticsScreen({ onGo }: Props) {
  const { colors } = useTheme();
  const { postCols } = useResponsive();
  const [timerRunning, setTimerRunning] = useState(false);
  const pulse = useRef(new Animated.Value(1)).current;
  const maxMin = Math.max(...weeklyStudyData.map((d) => d.mins), 1);

  useEffect(() => {
    if (!timerRunning) return;
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(pulse, { toValue: 1.06, duration: 500, useNativeDriver: true }),
      Animated.timing(pulse, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [timerRunning]);

  const year3Subjects = subjectsByYear['3'];

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <AppHeader title="Analytics" onProfile={() => onGo('profile')} onBuy={() => onGo('plans')} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
<Container maxWidth={1200}>
        <StreakCard streak={12} todayGoal={15} todayDone={8} />

        <View style={styles.ringRow}>
          <View style={[styles.ringCard, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
            <Ring pct={78} color={colors.purple[500]} track={colors.cardAlt} />
            <Text style={[styles.ringLabel, { color: colors.muted }]}>Overall accuracy</Text>
          </View>
          <View style={[styles.ringCard, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
            <Ring pct={64} color={colors.coral[500]} track={colors.cardAlt} />
            <Text style={[styles.ringLabel, { color: colors.muted }]}>Syllabus covered</Text>
          </View>
          <View style={[styles.ringCard, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
            <Ring pct={85} color="#10B981" track={colors.cardAlt} />
            <Text style={[styles.ringLabel, { color: colors.muted }]}>Daily goal hit</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.navy }]}>Weekly study rhythm</Text>
          <Text style={[styles.sectionLink, { color: colors.purple[600] }]}>Minutes / day</Text>
        </View>
        <View style={[styles.chartCard, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
          <View style={styles.barRow}>
            {weeklyStudyData.map((d) => {
              const h = Math.max(12, Math.round((d.mins / maxMin) * 110));
              const best = d.mins === maxMin;
              return (
                <View key={d.day} style={styles.barCol}>
                  <Text style={[styles.barVal, { color: colors.muted }]}>{d.mins}m</Text>
                  <View style={[styles.bar, { height: h, backgroundColor: best ? colors.purple[500] : colors.purple[200] }]} />
                  <Text style={[styles.barDay, { color: best ? colors.purple[700] : colors.muted }, best && { fontFamily: fonts.headingBold }]}>{d.day}</Text>
                </View>
              );
            })}
          </View>
          <Text style={[styles.chartFoot, { color: colors.muted }]}>Best day: Saturday · 95 mins · 41 questions</Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.navy }]}>Consistency heatmap</Text>
          <Text style={[styles.sectionLink, { color: colors.purple[600] }]}>Last 4 weeks</Text>
        </View>
        <View style={[styles.heatCard, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
          <View style={styles.heatGrid}>
            {heat.map((v, i) => (
              <View key={i} style={[styles.heatCell, { backgroundColor: v === 0 ? colors.cardAlt : v === 1 ? colors.purple[200] : v === 2 ? colors.purple[400] : colors.purple[600] }]} />
            ))}
          </View>
          <View style={styles.heatLegendRow}>
            <Text style={[styles.heatLegend, { color: colors.muted }]}>Less</Text>
            <View style={[styles.legendDot, { backgroundColor: colors.cardAlt }]} />
            <View style={[styles.legendDot, { backgroundColor: colors.purple[200] }]} />
            <View style={[styles.legendDot, { backgroundColor: colors.purple[400] }]} />
            <View style={[styles.legendDot, { backgroundColor: colors.purple[600] }]} />
            <Text style={[styles.heatLegend, { color: colors.muted }]}>More</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.navy }]}>3rd Year mastery</Text>
          <Text style={[styles.sectionLink, { color: colors.purple[600] }]}>Registered year</Text>
        </View>
        <View style={styles.pad}>
          {year3Subjects.map((s) => {
            const pct = Math.round((s.completed / s.topics) * 100);
            return (
              <View key={s.id} style={styles.masteryRow}>
                <View style={[styles.masteryDot, { backgroundColor: s.accent }]} />
                <View style={{ flex: 1 }}>
                  <View style={styles.masteryTop}>
                    <Text style={[styles.masteryName, { color: colors.navy }]} numberOfLines={1}>{s.name}</Text>
                    <Text style={[styles.masteryPct, { color: s.accent }]}>{pct}%</Text>
                  </View>
                  <View style={[styles.masteryOuter, { backgroundColor: colors.cardAlt }]}>
                    <View style={[styles.masteryInner, { width: `${pct}%`, backgroundColor: s.accent }]} />
                  </View>
                </View>
              </View>
            );
          })}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.navy }]}>Weak topic detector</Text>
          <Text style={[styles.sectionLink, { color: colors.purple[600] }]}>Auto-ranked</Text>
        </View>
        <View style={styles.pad}>
          <Grid cols={postCols} gap={spacing.sm}>
            {weakTopics.map((w, idx) => (
              <View key={w.id} style={[styles.weakCard, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
                <View style={[styles.weakBadge, { backgroundColor: colors.coral[100] }]}>
                  <Text style={[styles.weakBadgeText, { color: colors.coral[600] }]}>#{idx + 1}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.weakTop}>
                    <Text style={[styles.weakName, { color: colors.navy }]}>{w.topic}</Text>
                    <Text style={[styles.weakPct, { color: colors.coral[500] }]}>{w.accuracy}%</Text>
                  </View>
                  <Text style={[styles.weakSub, { color: colors.muted }]}>{w.subject} · {w.questions} attempted</Text>
                  <View style={[styles.weakBarOuter, { backgroundColor: colors.cardAlt }]}>
                    <View style={[styles.weakBarInner, { width: `${w.accuracy}%`, backgroundColor: colors.coral[500] }]} />
                  </View>
                </View>
              </View>
            ))}
          </Grid>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.navy }]}>Focus & break alerts</Text>
        </View>
        <View style={styles.pad}>
          <Animated.View style={[styles.focusCard, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow, transform: [{ scale: timerRunning ? pulse : 1 }] }]}>
            <View style={[styles.focusIcon, { backgroundColor: colors.purple[50] }]}>
              <Ionicons name="timer-outline" size={22} color={colors.purple[500]} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.focusTitle, { color: colors.navy }]}>{timerRunning ? 'Focus session running...' : 'Pomodoro focus timer'}</Text>
              <Text style={[styles.focusSub, { color: colors.muted }]}>25 min study · 5 min break · auto reminder</Text>
            </View>
            <TouchableOpacity
              style={[styles.startBtn, { backgroundColor: timerRunning ? colors.coral[500] : colors.purple[500] }]}
              activeOpacity={0.85}
              onPress={() => { playFeedback(timerRunning ? 'tap' : 'success'); setTimerRunning(!timerRunning); }}
            >
              <Text style={styles.startText}>{timerRunning ? 'Pause' : 'Start'}</Text>
            </TouchableOpacity>
          </Animated.View>

          <View style={[styles.focusCard, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
            <View style={[styles.focusIcon, { backgroundColor: colors.coral[50] }]}>
              <Ionicons name="alarm-outline" size={22} color={colors.coral[500]} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.focusTitle, { color: colors.navy }]}>Daily study reminder</Text>
              <Text style={[styles.focusSub, { color: colors.muted }]}>Every day at 7:00 PM · local time</Text>
            </View>
            <TouchableOpacity style={[styles.editBtn, { backgroundColor: colors.coral[100] }]} activeOpacity={0.85} onPress={() => playFeedback('tap')}>
              <Text style={[styles.editText, { color: colors.coral[600] }]}>Edit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Container>
</ScrollView>

      <BottomNav
        active="analytics"
        onChange={(key) => {
          if (key === 'home') onGo('home');
          if (key === 'subjects') onGo('subjects');
          if (key === 'community') onGo('community');
          if (key === 'profile') onGo('profile');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  ringRow: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.lg, marginTop: spacing.lg },
  ringCard: { flex: 1, borderRadius: radius.xl, paddingVertical: spacing.md, alignItems: 'center', borderWidth: 1, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 4 },
  ringText: { position: 'absolute', fontFamily: fonts.headingBold, fontSize: 13 },
  ringLabel: { fontFamily: fonts.body, fontSize: 9.5, marginTop: 6, textAlign: 'center' },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, marginTop: spacing.xl, marginBottom: spacing.sm },
  sectionTitle: { fontFamily: fonts.headingBold, fontSize: 16 },
  sectionLink: { fontFamily: fonts.headingBold, fontSize: 11 },
  chartCard: { marginHorizontal: spacing.lg, borderRadius: radius.xl, padding: spacing.lg, borderWidth: 1, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 4 },
  barRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 155 },
  barCol: { flex: 1, alignItems: 'center', justifyContent: 'flex-end', gap: 5 },
  barVal: { fontFamily: fonts.headingSemi, fontSize: 9 },
  bar: { width: 22, borderRadius: radius.sm },
  barDay: { fontFamily: fonts.body, fontSize: 10 },
  chartFoot: { fontFamily: fonts.body, fontSize: 11, marginTop: spacing.md, textAlign: 'center' },
  heatCard: { marginHorizontal: spacing.lg, borderRadius: radius.xl, padding: spacing.lg, borderWidth: 1, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 4 },
  heatGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  heatCell: { width: 24, height: 24, borderRadius: 6 },
  heatLegendRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: spacing.md, justifyContent: 'flex-end' },
  heatLegend: { fontFamily: fonts.body, fontSize: 10, marginHorizontal: 4 },
  legendDot: { width: 10, height: 10, borderRadius: 3 },
  pad: { paddingHorizontal: spacing.lg },
  masteryRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md },
  masteryDot: { width: 10, height: 10, borderRadius: 5 },
  masteryTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  masteryName: { fontFamily: fonts.headingSemi, fontSize: 12, maxWidth: 240 },
  masteryPct: { fontFamily: fonts.headingBold, fontSize: 12 },
  masteryOuter: { height: 6, borderRadius: radius.full, overflow: 'hidden' },
  masteryInner: { height: '100%', borderRadius: radius.full },
  weakCard: { flexDirection: 'row', gap: spacing.sm, borderRadius: radius.xl, padding: spacing.md, marginBottom: spacing.sm, borderWidth: 1, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 3 },
  weakBadge: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  weakBadgeText: { fontFamily: fonts.headingBold, fontSize: 11 },
  weakTop: { flexDirection: 'row', justifyContent: 'space-between' },
  weakName: { fontFamily: fonts.headingSemi, fontSize: 13 },
  weakPct: { fontFamily: fonts.headingBold, fontSize: 12 },
  weakSub: { fontFamily: fonts.body, fontSize: 10.5, marginTop: 1, marginBottom: 6 },
  weakBarOuter: { height: 5, borderRadius: radius.full, overflow: 'hidden' },
  weakBarInner: { height: '100%', borderRadius: radius.full },
  focusCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderRadius: radius.xl, padding: spacing.md, marginBottom: spacing.sm, borderWidth: 1, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 3 },
  focusIcon: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  focusTitle: { fontFamily: fonts.headingSemi, fontSize: 12.5 },
  focusSub: { fontFamily: fonts.body, fontSize: 10.5, marginTop: 2 },
  startBtn: { paddingHorizontal: spacing.md, paddingVertical: 7, borderRadius: radius.full },
  startText: { fontFamily: fonts.headingBold, fontSize: 11, color: '#fff' },
  editBtn: { paddingHorizontal: spacing.md, paddingVertical: 7, borderRadius: radius.full },
  editText: { fontFamily: fonts.headingBold, fontSize: 11 },
});
