import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle } from 'react-native-svg';
import { AppHeader } from '../components/AppHeader';
import { StreakCard } from '../components/StreakCard';
import { BottomNav } from '../components/BottomNav';
import { weakTopics, weeklyStudyData, subjectsByYear } from '../data/mock';
import { colors, fonts, radius, spacing, shadow } from '../theme';
import { playFeedback } from '../utils/feedback';

type Props = {
  onGo: (screen: 'home' | 'community' | 'profile' | 'plans') => void;
};

const heat = [
  1, 2, 0, 3, 1, 0, 2, 3, 3, 1, 0, 2,
  1, 3, 0, 0, 2, 1, 3, 2, 0, 1, 3, 1,
  2, 0, 0, 3,
];

function Ring({ pct, size = 64, stroke = 7, color }: { pct: number; size?: number; stroke?: number; color: string }) {
  const radiusVal = (size - stroke) / 2;
  const circ = 2 * Math.PI * radiusVal;
  const offset = circ - (pct / 100) * circ;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size}>
        <Circle cx={size / 2} cy={size / 2} r={radiusVal} stroke={colors.purple[50]} strokeWidth={stroke} fill="none" />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radiusVal}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={`${circ} ${circ}`}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <Text style={[styles.ringText, { color }]}>{pct}%</Text>
    </View>
  );
}

export function AnalyticsScreen({ onGo }: Props) {
  const [timerRunning, setTimerRunning] = useState(false);
  const pulse = useRef(new Animated.Value(1)).current;
  const maxMin = Math.max(...weeklyStudyData.map((d) => d.mins), 1);

  useEffect(() => {
    if (!timerRunning) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.06, duration: 500, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 500, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [timerRunning]);

  const year3Subjects = subjectsByYear['3'];

  return (
    <View style={styles.root}>
      <AppHeader title="Analytics" onProfile={() => onGo('profile')} onBuy={() => onGo('plans')} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        <StreakCard streak={12} todayGoal={15} todayDone={8} />

        {/* 3 ring metrics */}
        <View style={styles.ringRow}>
          <View style={styles.ringCard}>
            <Ring pct={78} color={colors.purple[500]} />
            <Text style={styles.ringLabel}>Overall accuracy</Text>
          </View>
          <View style={styles.ringCard}>
            <Ring pct={64} color={colors.coral[500]} />
            <Text style={styles.ringLabel}>Syllabus covered</Text>
          </View>
          <View style={styles.ringCard}>
            <Ring pct={85} color="#10B981" />
            <Text style={styles.ringLabel}>Daily goal hit</Text>
          </View>
        </View>

        {/* Weekly study bar chart */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Weekly study rhythm</Text>
          <Text style={styles.sectionLink}>Minutes / day</Text>
        </View>
        <View style={styles.chartCard}>
          <View style={styles.barRow}>
            {weeklyStudyData.map((d) => {
              const h = Math.max(12, Math.round((d.mins / maxMin) * 110));
              const best = d.mins === maxMin;
              return (
                <View key={d.day} style={styles.barCol}>
                  <Text style={styles.barVal}>{d.mins}m</Text>
                  <View
                    style={[
                      styles.bar,
                      { height: h, backgroundColor: best ? colors.purple[500] : colors.purple[200] },
                    ]}
                  />
                  <Text style={[styles.barDay, best && { color: colors.purple[700], fontFamily: fonts.headingBold }]}>
                    {d.day}
                  </Text>
                </View>
              );
            })}
          </View>
          <Text style={styles.chartFoot}>Best day: Saturday · 95 mins · 41 questions</Text>
        </View>

        {/* Study heatmap */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Consistency heatmap</Text>
          <Text style={styles.sectionLink}>Last 4 weeks</Text>
        </View>
        <View style={styles.heatCard}>
          <View style={styles.heatGrid}>
            {heat.map((v, i) => (
              <View
                key={i}
                style={[
                  styles.heatCell,
                  v === 0 && { backgroundColor: colors.purple[50] },
                  v === 1 && { backgroundColor: colors.purple[200] },
                  v === 2 && { backgroundColor: colors.purple[400] },
                  v === 3 && { backgroundColor: colors.purple[600] },
                ]}
              />
            ))}
          </View>
          <View style={styles.heatLegendRow}>
            <Text style={styles.heatLegend}>Less</Text>
            <View style={[styles.legendDot, { backgroundColor: colors.purple[50] }]} />
            <View style={[styles.legendDot, { backgroundColor: colors.purple[200] }]} />
            <View style={[styles.legendDot, { backgroundColor: colors.purple[400] }]} />
            <View style={[styles.legendDot, { backgroundColor: colors.purple[600] }]} />
            <Text style={styles.heatLegend}>More</Text>
          </View>
        </View>

        {/* Subject mastery bars */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>3rd Year mastery</Text>
          <Text style={styles.sectionLink}>Your registered year</Text>
        </View>
        <View style={styles.pad}>
          {year3Subjects.map((s) => {
            const pct = Math.round((s.completed / s.topics) * 100);
            return (
              <View key={s.id} style={styles.masteryRow}>
                <View style={[styles.masteryDot, { backgroundColor: s.accent }]} />
                <View style={{ flex: 1 }}>
                  <View style={styles.masteryTop}>
                    <Text style={styles.masteryName} numberOfLines={1}>{s.name}</Text>
                    <Text style={[styles.masteryPct, { color: s.accent }]}>{pct}%</Text>
                  </View>
                  <View style={styles.masteryOuter}>
                    <View style={[styles.masteryInner, { width: `${pct}%`, backgroundColor: s.accent }]} />
                  </View>
                </View>
              </View>
            );
          })}
        </View>

        {/* Weak topics severity */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Weak topic detector</Text>
          <Text style={styles.sectionLink}>Auto-ranked</Text>
        </View>
        <View style={styles.pad}>
          {weakTopics.map((w, idx) => (
            <View key={w.id} style={styles.weakCard}>
              <View style={styles.weakBadge}>
                <Text style={styles.weakBadgeText}>#{idx + 1}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <View style={styles.weakTop}>
                  <Text style={styles.weakName}>{w.topic}</Text>
                  <Text style={styles.weakPct}>{w.accuracy}%</Text>
                </View>
                <Text style={styles.weakSub}>{w.subject} · {w.questions} attempted</Text>
                <View style={styles.weakBarOuter}>
                  <View style={[styles.weakBarInner, { width: `${w.accuracy}%` }]} />
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Focus & break alerts */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Focus & break alerts</Text>
        </View>
        <View style={styles.pad}>
          <Animated.View style={[styles.focusCard, { transform: [{ scale: timerRunning ? pulse : 1 }] }]}>
            <View style={styles.focusIcon}>
              <Ionicons name="timer-outline" size={22} color={colors.purple[500]} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.focusTitle}>{timerRunning ? 'Focus session running...' : 'Pomodoro focus timer'}</Text>
              <Text style={styles.focusSub}>25 min study · 5 min break · auto reminder</Text>
            </View>
            <TouchableOpacity
              style={[styles.startBtn, timerRunning && { backgroundColor: colors.coral[500] }]}
              activeOpacity={0.85}
              onPress={() => {
                playFeedback(timerRunning ? 'tap' : 'success');
                setTimerRunning(!timerRunning);
              }}
            >
              <Text style={styles.startText}>{timerRunning ? 'Pause' : 'Start'}</Text>
            </TouchableOpacity>
          </Animated.View>

          <View style={styles.focusCard}>
            <View style={[styles.focusIcon, { backgroundColor: colors.coral[50] }]}>
              <Ionicons name="alarm-outline" size={22} color={colors.coral[500]} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.focusTitle}>Daily study reminder</Text>
              <Text style={styles.focusSub}>Every day at 7:00 PM · local time</Text>
            </View>
            <TouchableOpacity style={styles.editBtn} activeOpacity={0.85} onPress={() => playFeedback('tap')}>
              <Text style={styles.editText}>Edit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <BottomNav
        active="analytics"
        onChange={(key) => {
          if (key === 'home') onGo('home');
          if (key === 'community') onGo('community');
          if (key === 'profile') onGo('profile');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  ringRow: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.lg, marginTop: spacing.lg },
  ringCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    paddingVertical: spacing.md,
    alignItems: 'center',
    ...shadow.card,
  },
  ringText: { position: 'absolute', fontFamily: fonts.headingBold, fontSize: 13 },
  ringLabel: { fontFamily: fonts.body, fontSize: 9.5, color: colors.muted, marginTop: 6, textAlign: 'center' },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  sectionTitle: { fontFamily: fonts.headingBold, fontSize: 16, color: colors.purple[900] },
  sectionLink: { fontFamily: fonts.headingSemi, fontSize: 11, color: colors.purple[500] },
  chartCard: {
    marginHorizontal: spacing.lg,
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.lg,
    ...shadow.card,
  },
  barRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 155 },
  barCol: { flex: 1, alignItems: 'center', justifyContent: 'flex-end', gap: 5 },
  barVal: { fontFamily: fonts.bodyMedium, fontSize: 9, color: colors.muted },
  bar: { width: 22, borderRadius: radius.sm },
  barDay: { fontFamily: fonts.bodyMedium, fontSize: 10, color: colors.muted },
  chartFoot: { fontFamily: fonts.body, fontSize: 11, color: colors.muted, marginTop: spacing.md, textAlign: 'center' },
  heatCard: {
    marginHorizontal: spacing.lg,
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.lg,
    ...shadow.card,
  },
  heatGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  heatCell: { width: 24, height: 24, borderRadius: 6 },
  heatLegendRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: spacing.md, justifyContent: 'flex-end' },
  heatLegend: { fontFamily: fonts.body, fontSize: 10, color: colors.muted, marginHorizontal: 4 },
  legendDot: { width: 10, height: 10, borderRadius: 3 },
  pad: { paddingHorizontal: spacing.lg },
  masteryRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md },
  masteryDot: { width: 10, height: 10, borderRadius: 5 },
  masteryTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  masteryName: { fontFamily: fonts.headingSemi, fontSize: 12, color: colors.navy, maxWidth: 240 },
  masteryPct: { fontFamily: fonts.headingBold, fontSize: 12 },
  masteryOuter: { height: 6, borderRadius: radius.full, backgroundColor: colors.purple[50], overflow: 'hidden' },
  masteryInner: { height: '100%', borderRadius: radius.full },
  weakCard: {
    flexDirection: 'row',
    gap: spacing.sm,
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...shadow.card,
  },
  weakBadge: {
    width: 30,
    height: 30,
    borderRadius: radius.full,
    backgroundColor: colors.coral[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  weakBadgeText: { fontFamily: fonts.headingBold, fontSize: 11, color: colors.coral[600] },
  weakTop: { flexDirection: 'row', justifyContent: 'space-between' },
  weakName: { fontFamily: fonts.headingSemi, fontSize: 13, color: colors.navy },
  weakPct: { fontFamily: fonts.headingBold, fontSize: 12, color: colors.coral[500] },
  weakSub: { fontFamily: fonts.body, fontSize: 10.5, color: colors.muted, marginTop: 1, marginBottom: 6 },
  weakBarOuter: { height: 5, borderRadius: radius.full, backgroundColor: colors.purple[50], overflow: 'hidden' },
  weakBarInner: { height: '100%', backgroundColor: colors.coral[500], borderRadius: radius.full },
  focusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...shadow.card,
  },
  focusIcon: {
    width: 42,
    height: 42,
    borderRadius: radius.full,
    backgroundColor: colors.purple[50],
    alignItems: 'center',
    justifyContent: 'center',
  },
  focusTitle: { fontFamily: fonts.headingSemi, fontSize: 12.5, color: colors.navy },
  focusSub: { fontFamily: fonts.body, fontSize: 10.5, color: colors.muted, marginTop: 2 },
  startBtn: { backgroundColor: colors.purple[500], paddingHorizontal: spacing.md, paddingVertical: 7, borderRadius: radius.full },
  startText: { fontFamily: fonts.headingSemi, fontSize: 11, color: '#fff' },
  editBtn: { backgroundColor: colors.coral[100], paddingHorizontal: spacing.md, paddingVertical: 7, borderRadius: radius.full },
  editText: { fontFamily: fonts.headingSemi, fontSize: 11, color: colors.coral[600] },
});
