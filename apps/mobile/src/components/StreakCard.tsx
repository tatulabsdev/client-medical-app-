import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, radius, spacing, shadow } from '../theme';

export function StreakCard({ streak = 12, todayGoal = 15, todayDone = 8 }) {
  const pct = Math.min(100, Math.round((todayDone / todayGoal) * 100));
  return (
    <View style={styles.wrap}>
      <LinearGradient
        colors={['#7C3AED', '#A78BFA', '#C4B5FD']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <View style={styles.streakRow}>
              <View style={styles.flameWrap}>
                <Ionicons name="flame" size={14} color={colors.white} />
              </View>
              <Text style={styles.streakNum}>{streak}</Text>
              <Text style={styles.streakLabel}>day streak</Text>
            </View>
            <Text style={styles.todayText}>Today {todayDone}/{todayGoal} questions</Text>
            <View style={styles.progressOuter}>
              <View style={[styles.progressInner, { width: `${pct}%` }]} />
            </View>
          </View>
          <View style={styles.trophyWrap}>
            <Ionicons name="trophy" size={26} color={colors.white} />
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginHorizontal: spacing.lg, marginTop: spacing.md },
  gradient: { borderRadius: radius.xl, padding: spacing.lg, ...shadow.floating },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  streakRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  flameWrap: {
    width: 26, height: 26, borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center', justifyContent: 'center',
  },
  streakNum: { fontFamily: fonts.headingExtraBold, fontSize: 22, color: colors.white },
  streakLabel: { fontFamily: fonts.bodyMedium, fontSize: 13, color: colors.white, opacity: 0.95 },
  todayText: { fontFamily: fonts.body, fontSize: 12, color: colors.white, opacity: 0.95, marginBottom: 8 },
  progressOuter: {
    height: 8, borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.3)', overflow: 'hidden',
  },
  progressInner: { height: '100%', backgroundColor: colors.white, borderRadius: radius.full },
  trophyWrap: {
    width: 52, height: 52, borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center', justifyContent: 'center',
  },
});
