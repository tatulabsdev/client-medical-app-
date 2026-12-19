import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { StreakCard } from '../components/StreakCard';
import { BottomNav } from '../components/BottomNav';
import { weakTopics } from '../data/mock';
import { colors, fonts, radius, spacing, shadow } from '../theme';

type Props = {
  onGo: (screen: 'home' | 'community' | 'profile' | 'plans') => void;
};

const heat = [1, 2, 0, 3, 1, 0, 2, 3, 3, 1, 0, 2, 1, 3, 0, 0, 2, 1, 3, 2, 0, 1, 3, 1, 2, 0, 0, 3];

export function AnalyticsScreen({ onGo }: Props) {
  return (
    <View style={styles.root}>
      <AppHeader title="Analytics" onProfile={() => onGo('profile')} onBuy={() => onGo('plans')} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        <StreakCard streak={12} todayGoal={15} todayDone={8} />

        <View style={styles.metrics}>
          <View style={styles.metricCard}>
            <Text style={styles.metricNum}>78%</Text>
            <Text style={styles.metricLabel}>Accuracy</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={styles.metricNum}>24</Text>
            <Text style={styles.metricLabel}>Weak topics</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={styles.metricNum}>3h 20m</Text>
            <Text style={styles.metricLabel}>This week</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Study calendar</Text>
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
          <Text style={styles.heatLegend}>Tap day to see questions completed and time spent</Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Weak topic detector</Text>
          <Text style={styles.sectionLink}>Auto-ranked</Text>
        </View>
        <View style={styles.pad}>
          {weakTopics.map((w) => (
            <View key={w.id} style={styles.weakCard}>
              <View style={styles.weakTop}>
                <Text style={styles.weakName}>{w.topic}</Text>
                <Text style={styles.weakPct}>{w.accuracy}%</Text>
              </View>
              <Text style={styles.weakSub}>{w.subject} · {w.questions} questions attempted</Text>
              <View style={styles.weakBarOuter}>
                <View style={[styles.weakBarInner, { width: `${w.accuracy}%` }]} />
              </View>
            </View>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Focus & break alerts</Text>
        </View>
        <View style={styles.pad}>
          <View style={styles.focusCard}>
            <View style={styles.focusIcon}>
              <Ionicons name="timer-outline" size={22} color={colors.purple[500]} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.focusTitle}>Pomodoro focus timer</Text>
              <Text style={styles.focusSub}>25 min study · 5 min break · auto reminder</Text>
            </View>
            <TouchableOpacity style={styles.startBtn} activeOpacity={0.85}>
              <Text style={styles.startText}>Start</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.focusCard}>
            <View style={styles.focusIcon}>
              <Ionicons name="alarm-outline" size={22} color={colors.coral[500]} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.focusTitle}>Daily study reminder</Text>
              <Text style={styles.focusSub}>Every day at 7:00 PM · local time</Text>
            </View>
            <TouchableOpacity style={styles.editBtn} activeOpacity={0.85}>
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
  metrics: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.lg, marginTop: spacing.lg },
  metricCard: {
    flex: 1, backgroundColor: colors.white, borderRadius: radius.xl,
    padding: spacing.md, alignItems: 'center', ...shadow.card,
  },
  metricNum: { fontFamily: fonts.headingExtraBold, fontSize: 18, color: colors.purple[700] },
  metricLabel: { fontFamily: fonts.body, fontSize: 10, color: colors.muted, marginTop: 2 },
  sectionHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.lg, marginTop: spacing.xxl, marginBottom: spacing.md,
  },
  sectionTitle: { fontFamily: fonts.headingBold, fontSize: 18, color: colors.purple[900] },
  sectionLink: { fontFamily: fonts.headingSemi, fontSize: 12, color: colors.purple[500] },
  heatCard: { marginHorizontal: spacing.lg, backgroundColor: colors.white, borderRadius: radius.xl, padding: spacing.lg, ...shadow.card },
  heatGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  heatCell: { width: 26, height: 26, borderRadius: 7 },
  heatLegend: { fontFamily: fonts.body, fontSize: 11, color: colors.muted, marginTop: spacing.md },
  pad: { paddingHorizontal: spacing.lg },
  weakCard: {
    backgroundColor: colors.white, borderRadius: radius.xl,
    padding: spacing.md, marginBottom: spacing.sm, ...shadow.card,
  },
  weakTop: { flexDirection: 'row', justifyContent: 'space-between' },
  weakName: { fontFamily: fonts.headingSemi, fontSize: 13, color: colors.navy },
  weakPct: { fontFamily: fonts.headingBold, fontSize: 13, color: colors.coral[500] },
  weakSub: { fontFamily: fonts.body, fontSize: 11, color: colors.muted, marginTop: 2, marginBottom: 8 },
  weakBarOuter: { height: 6, borderRadius: radius.full, backgroundColor: colors.purple[50], overflow: 'hidden' },
  weakBarInner: { height: '100%', backgroundColor: colors.coral[400] ?? colors.coral[500], borderRadius: radius.full },
  focusCard: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md,
    backgroundColor: colors.white, borderRadius: radius.xl,
    padding: spacing.md, marginBottom: spacing.sm, ...shadow.card,
  },
  focusIcon: {
    width: 44, height: 44, borderRadius: radius.full,
    backgroundColor: colors.purple[50], alignItems: 'center', justifyContent: 'center',
  },
  focusTitle: { fontFamily: fonts.headingSemi, fontSize: 13, color: colors.navy },
  focusSub: { fontFamily: fonts.body, fontSize: 11, color: colors.muted, marginTop: 2 },
  startBtn: { backgroundColor: colors.purple[500], paddingHorizontal: spacing.md, paddingVertical: 8, borderRadius: radius.full },
  startText: { fontFamily: fonts.headingSemi, fontSize: 12, color: '#fff' },
  editBtn: { backgroundColor: colors.coral[100], paddingHorizontal: spacing.md, paddingVertical: 8, borderRadius: radius.full },
  editText: { fontFamily: fonts.headingSemi, fontSize: 12, color: colors.coral[600] },
});
